/**
 * Akshara Storage Manager
 * localStorage + IndexedDB abstraction layer
 * Offline-first, privacy-first, multi-profile
 */

// ============================================================
// LOCALSTORAGE — Small, fast, synchronous data
// ============================================================
export const LS = {
  PREFIX: 'akshara_',

  set(key, value) {
    try {
      localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('localStorage set failed:', e);
      return false;
    }
  },

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.PREFIX + key);
      return item !== null ? JSON.parse(item) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },

  remove(key) {
    localStorage.removeItem(this.PREFIX + key);
  },

  clear() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(this.PREFIX));
    keys.forEach(k => localStorage.removeItem(k));
  },

  // ============================================================
  // MULTI-PROFILE API
  // ============================================================

  getProfiles() {
    return this.get('profiles', []);
  },

  setProfiles(profiles) {
    this.set('profiles', profiles);
  },

  getActiveProfileId() {
    return this.get('active_profile', null);
  },

  setActiveProfileId(id) {
    this.set('active_profile', id);
  },

  createProfile(name, avatar, age = 5) {
    const id = 'profile_' + Date.now();
    const profile = { id, name, avatar, age, createdAt: new Date().toISOString() };
    const profiles = this.getProfiles();
    profiles.push(profile);
    this.setProfiles(profiles);
    // Initialize empty progress for this profile
    this.set(`progress_${id}`, {
      stars: 0, mathGames: 0, letterGames: 0, storiesRead: 0,
      streak: 0, lastPlayed: null, lettersLearned: [],
      achievements: [], dailyChallengesCompleted: [],
      completedStories: [], storyStars: {},
      memoryGames: 0, tracingGames: 0, clockGames: 0,
      codingGames: 0, geographyGames: 0, seasonsGames: 0,
      stickersEarned: []
    });
    return id;
  },

  deleteProfile(id) {
    const profiles = this.getProfiles().filter(p => p.id !== id);
    this.setProfiles(profiles);
    this.remove(`progress_${id}`);
    if (this.getActiveProfileId() === id) {
      this.setActiveProfileId(profiles[0]?.id || null);
    }
  },

  updateProfileMeta(id, updates) {
    const profiles = this.getProfiles().map(p =>
      p.id === id ? { ...p, ...updates } : p
    );
    this.setProfiles(profiles);
  },

  // ============================================================
  // CONVENIENCE — operate on the active profile
  // Backward-compatible: existing code that calls getProfile/getProgress
  // still works by routing through the active profile.
  // ============================================================

  getProfile() {
    const id = this.getActiveProfileId();
    if (!id) {
      // Legacy single-profile fallback
      return this.get('profile', { name: '', avatar: '🚂', createdAt: new Date().toISOString(), age: 5 });
    }
    const profiles = this.getProfiles();
    return profiles.find(p => p.id === id) || { name: '', avatar: '🚂', createdAt: new Date().toISOString(), age: 5 };
  },

  setProfile(p) {
    const id = this.getActiveProfileId();
    if (!id) {
      this.set('profile', p);
      return;
    }
    this.updateProfileMeta(id, p);
  },

  getSettings() {
    // Settings are device-level, shared across profiles
    return this.get('settings', {
      theme: 'light',
      soundEnabled: true,
      sfxVolume: 0.5,
      narrationEnabled: true,
      speechRate: 0.85,
      dyslexiaMode: false,
      textSize: 'normal',
      reducedMotion: false,
      colorblindSafe: false,
      parentPin: null,
      screenTimeLimit: 60,
      bedtimeMode: false,
      bedtimeHour: 20,
      pushNotifications: false
    });
  },
  setSettings: (s) => LS.set('settings', s),
  updateSettings(updates) {
    const current = this.getSettings();
    this.set('settings', { ...current, ...updates });
  },

  getProgress() {
    const id = this.getActiveProfileId();
    if (!id) {
      // Legacy single-profile fallback
      return this.get('progress', {
        stars: 0, mathGames: 0, letterGames: 0, storiesRead: 0,
        streak: 0, lastPlayed: null, lettersLearned: [],
        achievements: [], dailyChallengesCompleted: [],
        completedStories: [], storyStars: {},
        memoryGames: 0, tracingGames: 0, clockGames: 0,
        codingGames: 0, geographyGames: 0, seasonsGames: 0,
        stickersEarned: []
      });
    }
    return this.get(`progress_${id}`, {
      stars: 0, mathGames: 0, letterGames: 0, storiesRead: 0,
      streak: 0, lastPlayed: null, lettersLearned: [],
      achievements: [], dailyChallengesCompleted: [],
      completedStories: [], storyStars: {},
      memoryGames: 0, tracingGames: 0, clockGames: 0,
      codingGames: 0, geographyGames: 0, seasonsGames: 0,
      stickersEarned: []
    });
  },

  setProgress(p) {
    const id = this.getActiveProfileId();
    if (!id) { this.set('progress', p); return; }
    this.set(`progress_${id}`, p);
  },

  updateProgress(updates) {
    const current = this.getProgress();
    this.setProgress({ ...current, ...updates });
  },

  addStars(count) {
    const p = this.getProgress();
    p.stars = (p.stars || 0) + count;
    this.setProgress(p);
    return p.stars;
  },

  addSticker(stickerId) {
    const p = this.getProgress();
    if (!p.stickersEarned) p.stickersEarned = [];
    if (!p.stickersEarned.includes(stickerId)) {
      p.stickersEarned.push(stickerId);
      this.setProgress(p);
      return true;
    }
    return false;
  },

  // Migrate legacy single-profile data into the multi-profile system
  migrateLegacyProfile() {
    const legacyProfile = this.get('profile', null);
    if (!legacyProfile || !legacyProfile.name) return;
    if (this.getProfiles().length > 0) return; // already migrated

    const id = this.createProfile(legacyProfile.name, legacyProfile.avatar || '🚂', legacyProfile.age || 5);
    const legacyProgress = this.get('progress', null);
    if (legacyProgress) {
      this.set(`progress_${id}`, { ...legacyProgress, stickersEarned: legacyProgress.stickersEarned || [] });
    }
    this.setActiveProfileId(id);
    // Keep legacy keys as fallback, don't delete them
  }
};

// ============================================================
// INDEXEDDB — Larger data: stories progress, analytics
// ============================================================
const DB_NAME = 'AksharaDB';
const DB_VERSION = 1;

class IndexedDBManager {
  constructor() {
    this.db = null;
    this.ready = this._init();
  }

  _init() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        console.warn('IndexedDB not supported — falling back to memory');
        resolve(null);
        return;
      }

      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;

        if (!db.objectStoreNames.contains('storyProgress')) {
          const store = db.createObjectStore('storyProgress', { keyPath: 'storyId' });
          store.createIndex('completedAt', 'completedAt');
        }

        if (!db.objectStoreNames.contains('sessions')) {
          const store = db.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
          store.createIndex('module', 'module');
          store.createIndex('date', 'date');
        }

        if (!db.objectStoreNames.contains('vocabulary')) {
          db.createObjectStore('vocabulary', { keyPath: 'word' });
        }

        if (!db.objectStoreNames.contains('mathPerformance')) {
          const store = db.createObjectStore('mathPerformance', { keyPath: 'id', autoIncrement: true });
          store.createIndex('type', 'type');
          store.createIndex('date', 'date');
        }
      };

      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };

      req.onerror = (e) => {
        console.error('IndexedDB error:', e);
        resolve(null);
      };
    });
  }

  async _transaction(storeName, mode, callback) {
    await this.ready;
    if (!this.db) return null;

    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      const req = callback(store);

      if (req) {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } else {
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      }
    });
  }

  async saveStoryProgress(storyId, data) {
    return this._transaction('storyProgress', 'readwrite', (store) =>
      store.put({ storyId, ...data, updatedAt: new Date().toISOString() })
    );
  }

  async getStoryProgress(storyId) {
    return this._transaction('storyProgress', 'readonly', (store) =>
      store.get(storyId)
    );
  }

  async getAllStoryProgress() {
    return this._transaction('storyProgress', 'readonly', (store) =>
      store.getAll()
    );
  }

  async logSession(module, durationMs, score, details = {}) {
    return this._transaction('sessions', 'readwrite', (store) =>
      store.add({
        module,
        durationMs,
        score,
        date: new Date().toISOString(),
        profileId: LS.getActiveProfileId(),
        ...details
      })
    );
  }

  async getSessionsByModule(module) {
    await this.ready;
    if (!this.db) return [];

    return new Promise((resolve) => {
      const tx = this.db.transaction('sessions', 'readonly');
      const store = tx.objectStore('sessions');
      const index = store.index('module');
      const req = index.getAll(module);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async getAllSessions() {
    return this._transaction('sessions', 'readonly', (store) => store.getAll()) || [];
  }

  async learnWord(word, definition) {
    return this._transaction('vocabulary', 'readwrite', (store) =>
      store.put({ word, definition, learnedAt: new Date().toISOString() })
    );
  }

  async getVocabulary() {
    return this._transaction('vocabulary', 'readonly', (store) => store.getAll()) || [];
  }

  async logMathResult(type, problem, correct, timeMs) {
    return this._transaction('mathPerformance', 'readwrite', (store) =>
      store.add({ type, problem, correct, timeMs, date: new Date().toISOString() })
    );
  }

  async getMathPerformance() {
    return this._transaction('mathPerformance', 'readonly', (store) => store.getAll()) || [];
  }

  async getAnalyticsSummary() {
    const [sessions, mathPerf, vocab, storyProg] = await Promise.all([
      this.getAllSessions(),
      this.getMathPerformance(),
      this.getVocabulary(),
      this.getAllStoryProgress()
    ]);

    const activeId = LS.getActiveProfileId();
    const profileSessions = activeId
      ? sessions.filter(s => s.profileId === activeId || !s.profileId)
      : sessions;

    const totalTime = profileSessions.reduce((sum, s) => sum + (s.durationMs || 0), 0);
    const mathCorrect = mathPerf.filter(m => m.correct).length;
    const mathTotal = mathPerf.length;

    return {
      totalSessions: profileSessions.length,
      totalTimeMins: Math.round(totalTime / 60000),
      mathAccuracy: mathTotal ? Math.round((mathCorrect / mathTotal) * 100) : 0,
      wordsLearned: vocab.length,
      storiesCompleted: storyProg.filter(s => s.completed).length,
      moduleBreakdown: profileSessions.reduce((acc, s) => {
        acc[s.module] = (acc[s.module] || 0) + 1;
        return acc;
      }, {})
    };
  }
}

export const IDB = new IndexedDBManager();
