/**
 * Akshara Audio & Speech Manager
 * Web Speech API narration + sound effects via Web Audio API
 * Graceful degradation when APIs unavailable
 */

import { LS } from './storage.js';

// ============================================================
// SPEECH (Web Speech API)
// ============================================================
export const Speech = {
  synth: window.speechSynthesis || null,
  voice: null,
  currentUtterance: null,
  _keepAliveInterval: null,

  init() {
    if (!this.synth) {
      console.warn('[Speech] speechSynthesis not available in this browser');
      return;
    }

    const selectVoice = (voices) => {
      if (!voices || !voices.length) return;
      // Prefer child-friendly English female voices
      this.voice =
        voices.find(v => v.lang.startsWith('en') && v.name.includes('Samantha')) ||
        voices.find(v => v.lang.startsWith('en') && v.name.includes('Karen'))    ||
        voices.find(v => v.lang.startsWith('en') && v.name.includes('Moira'))    ||
        voices.find(v => v.lang.startsWith('en') && v.name.includes('Google UK English Female')) ||
        voices.find(v => v.lang.startsWith('en') && v.name.includes('Google US English')) ||
        voices.find(v => v.lang.startsWith('en') && !v.name.toLowerCase().includes('male')) ||
        voices.find(v => v.lang.startsWith('en')) ||
        voices[0] || null;
      console.log('[Speech] Voice ready:', this.voice?.name || 'browser default');
    };

    // Voices may already be available (Firefox, Safari)
    const existing = this.synth.getVoices();
    if (existing.length) {
      selectVoice(existing);
    }
    // Chrome fires onvoiceschanged after async load
    this.synth.onvoiceschanged = () => selectVoice(this.synth.getVoices());

    // Chrome: speechSynthesis freezes after ~15 s of speaking.
    // Pausing + resuming every 10 s keeps it alive.
    clearInterval(this._keepAliveInterval);
    this._keepAliveInterval = setInterval(() => {
      if (this.synth && this.synth.speaking) {
        this.synth.pause();
        this.synth.resume();
      }
    }, 10000);
  },

  speak(text, opts = {}) {
    if (!this.synth) return Promise.resolve();
    const settings = LS.getSettings();
    if (!(settings.narrationEnabled ?? true)) return Promise.resolve();

    // Chrome bug: cancel() then immediate speak() in the same tick is silently dropped.
    // Always cancel first, then defer speak() to the next tick.
    this.synth.cancel();
    this.currentUtterance = null;

    return new Promise((resolve) => {
      setTimeout(() => {
        if (!this.synth) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(text);
        u.voice  = this.voice;
        u.rate   = opts.rate   ?? settings.speechRate ?? 0.85;
        u.pitch  = opts.pitch  ?? 1.1;
        u.volume = opts.volume ?? 1.0;
        u.onend  = () => { this.currentUtterance = null; resolve(); };
        u.onerror = (e) => {
          console.warn('[Speech] error:', e.error, '|', text.slice(0, 60));
          this.currentUtterance = null;
          resolve();
        };
        this.currentUtterance = u;
        this.synth.speak(u);
      }, 50); // 50 ms gap lets Chrome process the cancel before the new speak
    });
  },

  speakWord(word) {
    return this.speak(word, { rate: 0.7, pitch: 1.2 });
  },

  speakNumber(num) {
    return this.speak(String(num), { rate: 0.8, pitch: 1.1 });
  },

  speakLetter(letter) {
    return this.speak(letter, { rate: 0.7, pitch: 1.2 });
  },

  speakNative(text, langCode, opts = {}) {
    if (!this.synth) return Promise.resolve();
    const settings = LS.getSettings();
    if (!(settings.narrationEnabled ?? true)) return Promise.resolve();

    this.synth.cancel();
    this.currentUtterance = null;

    return new Promise((resolve) => {
      setTimeout(() => {
        if (!this.synth) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(text);
        const voices = this.synth.getVoices();
        const langPrefix = langCode.split('-')[0];
        u.voice = voices.find(v => v.lang === langCode) ||
                  voices.find(v => v.lang.startsWith(langPrefix)) ||
                  null;
        u.lang   = langCode;
        u.rate   = opts.rate   ?? settings.speechRate ?? 0.85;
        u.pitch  = opts.pitch  ?? 1.1;
        u.volume = opts.volume ?? 1.0;
        u.onend  = () => { this.currentUtterance = null; resolve(); };
        u.onerror = (e) => {
          console.warn('[Speech] native error:', e.error, '|', text.slice(0, 60));
          this.currentUtterance = null;
          resolve();
        };
        this.currentUtterance = u;
        this.synth.speak(u);
      }, 50);
    });
  },

  stop() {
    // Unconditionally cancel — synth.speaking is unreliable in Chrome when stuck
    if (this.synth) this.synth.cancel();
    this.currentUtterance = null;
  },

  isSpeaking() {
    return this.synth?.speaking ?? false;
  },

  setEnabled(enabled) {
    LS.updateSettings({ narrationEnabled: enabled });
  }
};

// ============================================================
// SOUND EFFECTS (Web Audio API)
// ============================================================
export const SFX = {
  ctx: null,
  enabled: true,
  volume: 0.5,

  init() {
    const settings = LS.getSettings();
    this.enabled = settings.soundEnabled ?? true;
    this.volume  = settings.sfxVolume    ?? 0.5;
  },

  _getCtx() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch { return null; }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  _playTone(frequency, duration, type = 'sine', gainStart = 0.3, gainEnd = 0) {
    if (!this.enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    // Scale gain by volume setting
    const v = this.volume;
    gain.gain.setValueAtTime(gainStart * v, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(Math.max(gainEnd * v, 0.001), ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  },

  _playSequence(notes) {
    if (!this.enabled) return;
    let time = 0;
    notes.forEach(([freq, dur, type]) => {
      setTimeout(() => this._playTone(freq, dur, type || 'sine'), time * 1000);
      time += dur * 0.8;
    });
  },

  correct() {
    this._playSequence([[523, 0.15], [659, 0.15], [784, 0.25]]);
  },

  wrong() {
    this._playSequence([[300, 0.15, 'sawtooth'], [220, 0.25, 'sawtooth']]);
  },

  star() {
    this._playSequence([[784, 0.1], [1046, 0.1], [1318, 0.2], [1046, 0.1], [1568, 0.3]]);
  },

  celebration() {
    this._playSequence([
      [523, 0.1], [659, 0.1], [784, 0.1], [1046, 0.1],
      [784, 0.1], [1046, 0.1], [1318, 0.3]
    ]);
  },

  tap() {
    this._playTone(800, 0.06, 'sine', 0.15, 0);
  },

  pop() {
    this._playTone(600, 0.08, 'sine', 0.2, 0);
  },

  whoosh() {
    const ctx = this._getCtx();
    if (!ctx || !this.enabled) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  },

  levelUp() {
    this._playSequence([
      [523, 0.08], [587, 0.08], [659, 0.08], [698, 0.08],
      [784, 0.08], [880, 0.08], [988, 0.08], [1046, 0.3]
    ]);
  },

  pageFlip() {
    this._playTone(400, 0.08, 'triangle', 0.1, 0);
  },

  setEnabled(enabled) {
    this.enabled = enabled;
    LS.updateSettings({ soundEnabled: enabled });
  },

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    LS.updateSettings({ sfxVolume: this.volume });
  }
};

// ============================================================
// INITIALIZATION
// ============================================================
export function initAudio() {
  Speech.init();
  SFX.init();

  // Resume AudioContext on every user interaction (browsers suspend it when the tab is backgrounded)
  const resume = () => {
    if (SFX.ctx && SFX.ctx.state === 'suspended') {
      SFX.ctx.resume().catch(() => {});
    } else if (!SFX.ctx) {
      SFX._getCtx();
    }
  };
  document.addEventListener('click',      resume, { passive: true });
  document.addEventListener('touchstart', resume, { passive: true });
}
