# KidLearn Platform — Enterprise Blueprint

## PART 11–12: RESPONSIVE DESIGN STRATEGY & FOLDER STRUCTURE

### Breakpoints
| Breakpoint | Range | Layout |
|---|---|---|
| Mobile | < 640px | Single column, bottom nav, large touch targets |
| Tablet | 641–1024px | 2-column grid, top nav, medium spacing |
| Desktop | > 1024px | Multi-column, top nav with all links |

### Touch Target Rules
- All interactive elements: minimum 44×44px (WCAG 2.5.5)
- Game option buttons: minimum 64px height
- Memory cards: minimum 70px
- Navigation items: minimum 56px

### Folder Structure
```
KidLearn/
├── index.html              # App shell (SPA entry point)
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker (offline-first)
├── styles/
│   ├── design-system.css   # Design tokens, utilities, reset
│   ├── themes.css          # Light/Dark/Auto theme variables
│   ├── animations.css      # Animation library
│   └── components.css      # UI component library
├── js/
│   ├── app.js              # Bootstrap, router wiring, PWA
│   ├── core/
│   │   ├── router.js       # Hash-based SPA router
│   │   ├── storage.js      # localStorage + IndexedDB
│   │   ├── theme.js        # Theme engine
│   │   ├── audio.js        # Web Speech + Web Audio API
│   │   └── rewards.js      # Gamification engine
│   └── screens/
│       ├── home.js         # Home/dashboard screen
│       ├── math.js         # Math games module
│       ├── letters.js      # Letters/literacy module
│       ├── stories.js      # Story world + reader
│       ├── extras.js       # Explore module
│       ├── rewards.js      # Trophy room
│       └── parent.js       # Parent dashboard
├── data/
│   └── content.js          # All educational content (ES module)
├── icons/                  # PWA icons (72,96,128,192,512px)
└── assets/                 # Images, sounds (future)
```

## PART 13: AZURE STATIC HOSTING DEPLOYMENT

### Prerequisites
```bash
npm install -g @azure/static-web-apps-cli
az login
```

### Method 1: Azure Blob Storage (Recommended)
```bash
# Create storage account
az storage account create \
  --name kidlearnapp \
  --resource-group KidLearnRG \
  --location eastus \
  --sku Standard_LRS

# Enable static website
az storage blob service-properties update \
  --account-name kidlearnapp \
  --static-website \
  --index-document index.html \
  --404-document index.html

# Upload files
az storage blob upload-batch \
  --destination '$web' \
  --source . \
  --account-name kidlearnapp \
  --overwrite

# Get URL
az storage account show \
  --name kidlearnapp \
  --resource-group KidLearnRG \
  --query "primaryEndpoints.web" \
  --output tsv
```

### Method 2: Azure Static Web Apps (Recommended for CI/CD)
```yaml
# .github/workflows/azure-static-web-apps.yml
name: Deploy KidLearn

on:
  push:
    branches: [ main ]

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Azure Static Web Apps
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/"
          output_location: "/"
```

### Custom Domain (Azure CDN)
```bash
# Create CDN profile
az cdn profile create \
  --name kidlearn-cdn \
  --resource-group KidLearnRG \
  --sku Standard_Microsoft

# Add custom domain
az cdn custom-domain create \
  --endpoint-name kidlearn-endpoint \
  --hostname www.yourdomain.com \
  --name kidlearn-custom-domain \
  --profile-name kidlearn-cdn \
  --resource-group KidLearnRG
```

### Azure CDN Cache Rules (staticwebapp.config.json)
```json
{
  "routes": [
    {
      "route": "/sw.js",
      "headers": {
        "Cache-Control": "no-cache"
      }
    },
    {
      "route": "/styles/*",
      "headers": {
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    },
    {
      "route": "/js/*",
      "headers": {
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    },
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ],
  "globalHeaders": {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:;"
  },
  "navigationFallback": {
    "rewrite": "/index.html"
  }
}
```

## PART 14–16: PWA, SERVICE WORKER & MANIFEST

Already implemented in:
- `/sw.js` — Cache-first strategy, offline-first
- `/manifest.json` — Full PWA manifest with shortcuts
- Install prompt handled in `index.html`

## PART 17–18: LOCALSTORAGE & INDEXEDDB SCHEMA

### localStorage Keys (prefix: `kidlearn_`)
```
kidlearn_profile      → { name, avatar, age, createdAt }
kidlearn_settings     → { theme, soundEnabled, narrationEnabled, speechRate,
                          dyslexiaMode, textSize, reducedMotion, colorblindSafe,
                          parentPin, screenTimeLimit, bedtimeMode, bedtimeHour }
kidlearn_progress     → { stars, mathGames, letterGames, storiesRead, streak,
                          lastPlayed, lettersLearned[], achievements[],
                          completedStories[], storyStars{}, memoryGames,
                          completedColors }
kidlearn_last_welcome → "Mon May 04 2026" (date string)
```

### IndexedDB Stores (`KidLearnDB` v1)
```
storyProgress    → { storyId (key), currentPage, completed, completedAt, durationMs }
sessions         → { id (auto), module, durationMs, score, date, ...details }
vocabulary       → { word (key), definition, learnedAt }
mathPerformance  → { id (auto), type, problem, correct, timeMs, date }
```

## PART 19: PARENT DASHBOARD SYSTEM

- PIN-protected (default: 1234, changeable)
- Session-level auth (`window.kidlearn.parentAuthenticated`)
- Analytics summary from IndexedDB
- Module activity breakdown with progress bars
- Achievement tracking
- Full settings panel (theme, sound, accessibility, screen time)
- Data reset capability
- Local-only — zero external data transmission

## PART 20: REWARD ENGINE

Located in `/js/core/rewards.js`:
- `awardStars(count)` — adds stars, updates UI, triggers achievement check
- `checkAchievements()` — evaluates all 14 achievement conditions
- `showCelebration(opts)` — full-screen celebration modal with confetti
- `showToast(msg, type)` — accessible toast notifications
- `updateStreak()` — daily streak tracking
- `Confetti.launch()` — particle confetti system
- `Confetti.mini()` — element-level sparkle confetti

## PART 21: STORY ENGINE

Located in `/js/screens/stories.js`:
- Story library browser (grid)
- Page-by-page reader with progress bar
- Word highlighting (auto + click-to-pronounce)
- Web Speech API narration
- Auto-play mode
- Interactive comprehension quiz (3 questions per story)
- Moral lesson display
- Progress saved to IndexedDB
- Stars awarded on completion

### Story Schema
```javascript
{
  id: string,
  title: string,
  emoji: string,
  theme: string,
  ageRange: [min, max],
  duration: number,         // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  tags: string[],
  color: string,            // hex color for cover
  moralLesson: string,
  badge: string,            // emoji
  badgeName: string,
  pages: [{
    id: string,
    text: string,
    highlight: string[],    // words to highlight
    sound: string,          // SFX tag (future)
    emoji: string           // page illustration
  }],
  quiz: [{
    q: string,
    options: string[],
    answer: number          // index of correct option
  }]
}
```

## PART 22–23: SECURITY & PRIVACY FRAMEWORK

### No-External-Dependency Guarantees
- Zero backend API calls
- Zero third-party trackers or analytics
- Zero ad networks
- All fonts loaded from Google Fonts (one CDN dependency for aesthetics; can be self-hosted)
- All data lives in localStorage/IndexedDB on device

### Content Security Policy
```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src https://fonts.gstatic.com;
img-src 'self' data:;
connect-src 'none';
```

### Parent PIN Security
- PIN stored in localStorage (hashed in production enhancement)
- Session-level auth (re-required on refresh)
- No brute-force protection needed (local device only)
- Production enhancement: bcrypt hash PIN

### Child Safety
- No user-generated content
- No social features
- No external links visible to child
- No in-app purchases
- Curated, age-appropriate content only

## PART 24: ACCESSIBILITY FRAMEWORK

| Feature | Implementation |
|---|---|
| WCAG 2.1 AA | Color contrast ratios, focus styles |
| Screen readers | ARIA labels, roles, live regions |
| Keyboard nav | Tab/Enter/Space on all interactive elements |
| Dyslexia mode | OpenDyslexic font, wider spacing |
| Colorblind safe | Alt color palette mode |
| Reduced motion | CSS `prefers-reduced-motion` + body class |
| Large text | 3 text size options |
| Touch targets | Min 44×44px all interactive elements |
| Audio narration | Web Speech API on all content |
| High contrast | Dark theme provides alt contrast |

## PART 27: TESTING STRATEGY

### Unit Tests (Jest/Vitest)
```javascript
// storage.test.js
test('LS.getProgress returns defaults', () => {
  const p = LS.getProgress();
  expect(p.stars).toBe(0);
  expect(p.streak).toBe(0);
});

// rewards.test.js
test('awardStars increases star count', () => {
  LS.updateProgress({ stars: 5 });
  const total = awardStars(3);
  expect(total).toBe(8);
});
```

### E2E Tests (Playwright)
```javascript
test('child can complete counting game', async ({ page }) => {
  await page.goto('/');
  await page.click('[aria-label="Numbers and Math games"]');
  await page.click('[aria-label="Counting game"]');
  // Answer 10 questions...
  await expect(page.locator('.celebration-modal')).toBeVisible();
});
```

### Lighthouse Targets
| Category | Target |
|---|---|
| Performance | ≥ 95 |
| Accessibility | ≥ 98 |
| Best Practices | ≥ 95 |
| SEO | ≥ 90 |
| PWA | ✅ All checks |

## PART 28: PERFORMANCE STRATEGY

- **No build step** — Native ES modules, no bundler required
- **CSS custom properties** — Single-pass theme without JS overhead
- **requestAnimationFrame** — All animations via CSS
- **Lazy rendering** — Screens only rendered on navigation
- **Service worker** — Cache-first offline performance
- **Web Speech API** — Native, no audio file downloads
- **Web Audio API** — Procedural sound effects, ~0KB
- **IndexedDB async** — Non-blocking analytics writes
- **Content as JS modules** — One file, no CORS, cached by SW

### Core Web Vitals Targets
| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTFB (Time to First Byte) | < 800ms (CDN) |

## PART 29–30: ENTERPRISE SCALABILITY & FUTURE ROADMAP

### Phase 1 (Current — MVP) ✅
- 5 stories, math/letters/extras modules
- Offline PWA, local storage
- Parent dashboard
- Reward engine

### Phase 2 — Multi-Child Profiles
```javascript
// Extend localStorage schema
const PROFILES = [
  { id: 'child1', name: 'Aarav', avatar: '🚂', progress: {...} },
  { id: 'child2', name: 'Mia', avatar: '🦋', progress: {...} }
];
```

### Phase 3 — Cloud Sync (Azure)
- Azure Cosmos DB (free tier) for progress sync
- Azure B2C for parent auth
- Background sync via Service Worker
- Conflict resolution: device wins (offline-first)

### Phase 4 — AI Tutor
```javascript
// Adaptive difficulty via Claude API
const response = await anthropic.messages.create({
  model: 'claude-sonnet-4-6',
  messages: [{
    role: 'user',
    content: `Child got ${accuracy}% accuracy in math addition level ${level}. 
              Recommend: increase difficulty, maintain, or decrease? 
              Respond with: {action: 'increase'|'maintain'|'decrease', reason: string}`
  }]
});
```

### Phase 5 — Voice Assistant
- Wake word detection (future Web API)
- "Hey KidLearn, read me a story about trains!"
- Voice-driven game navigation

### Phase 6 — Printable Worksheets
- Client-side PDF generation (jsPDF)
- Math practice sheets
- Letter tracing worksheets
- Story comprehension handouts

### Phase 7 — Multi-Language
```javascript
const LOCALES = {
  'en': { /* English content */ },
  'es': { /* Spanish content */ },
  'fr': { /* French content */ },
  'hi': { /* Hindi content */ }
};
```

### Phase 8 — Teacher Mode
- Class management
- Student progress reports
- Curriculum alignment (Common Core)
- Printable report cards

### Phase 9 — Content Expansion
- 50+ stories
- Video read-alongs
- Interactive coloring pages
- Music & rhythm module
- Science basics module

## ARCHITECTURE DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                    KIDLEARN PLATFORM                         │
│                    (Static SPA PWA)                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────┐    ┌──────────────────────────────┐  │
│  │   index.html    │    │      Service Worker           │  │
│  │  (App Shell)    │    │  (Cache-first offline layer) │  │
│  └────────┬────────┘    └──────────────────────────────┘  │
│           │                                                 │
│  ┌────────▼─────────────────────────────────────────────┐  │
│  │                   js/app.js                          │  │
│  │         (Bootstrap, Router, Theme, Audio)            │  │
│  └────────────────────────┬─────────────────────────────┘  │
│                           │                                 │
│         ┌─────────────────┼─────────────────┐              │
│         ▼                 ▼                 ▼              │
│  ┌──────────┐    ┌────────────────┐  ┌────────────────┐   │
│  │ Router   │    │  Theme Engine  │  │  Audio Engine  │   │
│  │(hash SPA)│    │(CSS vars, dark)│  │(Speech + SFX) │   │
│  └──────────┘    └────────────────┘  └────────────────┘   │
│         │                                                   │
│  ┌──────┴───────────────────────────────────────────────┐  │
│  │              Screen Modules                           │  │
│  │  ┌────────┐ ┌────────┐ ┌─────────┐ ┌─────────────┐  │  │
│  │  │ Home   │ │  Math  │ │Letters  │ │Story World  │  │  │
│  │  └────────┘ └────────┘ └─────────┘ └─────────────┘  │  │
│  │  ┌────────┐ ┌────────┐ ┌─────────┐                   │  │
│  │  │Extras  │ │Rewards │ │ Parent  │                   │  │
│  │  └────────┘ └────────┘ └─────────┘                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                   Core Services                       │  │
│  │  ┌──────────────────┐  ┌──────────────────────────┐  │  │
│  │  │    Storage       │  │      Rewards Engine      │  │  │
│  │  │ localStorage +   │  │ Stars, Badges, Confetti  │  │  │
│  │  │   IndexedDB      │  │ Streaks, Achievements    │  │  │
│  │  └──────────────────┘  └──────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              data/content.js                          │  │
│  │   Stories (5) | Math | Letters | Extras | Achievements│  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  DEPLOYMENT: Azure Blob Storage / Azure Static Web Apps     │
│  OFFLINE:    Service Worker cache-first                     │
│  STORAGE:    localStorage + IndexedDB (100% local)         │
│  PWA:        Manifest + SW + HTTPS                         │
└─────────────────────────────────────────────────────────────┘
```

## HOW TO RUN LOCALLY

### Option 1: Python (zero dependencies)
```bash
cd KidLearn
python3 -m http.server 8080
# Open http://localhost:8080
```

### Option 2: Node.js (via npx)
```bash
cd KidLearn
npx serve .
# Open http://localhost:3000
```

### Option 3: VS Code Live Server
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

> ⚠️ Must be served over HTTP/HTTPS (not file://) for ES modules and Service Worker to work.
