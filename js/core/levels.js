/**
 * Akshara Level System
 * Maps child age (5-10) to content difficulty levels (1-4)
 * Level 1 = Easy (age 5-6)  Level 2 = Medium (age 6-7)
 * Level 3 = Hard  (age 7-9) Level 4 = Advanced (age 9-10)
 */

export const LEVEL_META = {
  1: { label: 'L1', name: 'Starter',  emoji: '🌱', color: '#6BCB77', ages: '5–6' },
  2: { label: 'L2', name: 'Explorer', emoji: '🌟', color: '#4D96FF', ages: '6–7' },
  3: { label: 'L3', name: 'Achiever', emoji: '🔥', color: '#FF8C00', ages: '7–9' },
  4: { label: 'L4', name: 'Champion', emoji: '🏆', color: '#C77DFF', ages: '9–10' },
};

/**
 * Returns [minLevel, maxLevel] for a given age.
 * Age-appropriate range is used as the *default*; the child can
 * manually pick any level (Option C override).
 */
export function getLevelRange(age) {
  const a = parseInt(age) || 5;
  if (a <= 5) return [1, 1];
  if (a === 6) return [1, 2];
  if (a === 7) return [2, 2];
  if (a === 8) return [2, 3];
  if (a === 9) return [3, 3];
  return [3, 4]; // age 10+
}

/** Default (highest age-appropriate) level for a given age. */
export function getDefaultLevel(age) {
  return getLevelRange(age)[1];
}

/** Filter a flat question array to those within [minLevel, maxLevel]. */
export function filterByLevel(questions, minLevel, maxLevel) {
  return questions.filter(q => q.level >= minLevel && q.level <= maxLevel);
}

/**
 * Render a row of level-picker pill buttons.
 * activeLevel  — currently selected level (number)
 * ageRange     — [min, max] from getLevelRange(age); levels outside range are shown dimmed
 * onSelect     — JS expression string called with the chosen level number, e.g. "pickLevel(%L)"
 */
export function renderLevelPicker(activeLevel, ageRange, onSelect) {
  return `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      <span style="font-size:0.78rem;font-weight:800;color:var(--theme-text-muted);text-transform:uppercase;letter-spacing:0.05em;">Level:</span>
      ${[1,2,3,4].map(lvl => {
        const m = LEVEL_META[lvl];
        const isActive = lvl === activeLevel;
        const inRange = lvl >= ageRange[0] && lvl <= ageRange[1];
        const handler = onSelect.replace('%L', lvl);
        return `<button
          onclick="${handler}"
          title="${m.name} (Ages ${m.ages})"
          aria-pressed="${isActive}"
          style="
            padding:5px 12px;border-radius:999px;font-family:inherit;
            font-size:0.82rem;font-weight:800;cursor:pointer;
            border:2px solid ${isActive ? m.color : 'var(--theme-border)'};
            background:${isActive ? m.color : 'var(--theme-surface)'};
            color:${isActive ? 'white' : inRange ? 'var(--theme-text-primary)' : 'var(--theme-text-muted)'};
            opacity:${inRange || isActive ? 1 : 0.55};
            transition:all 0.18s;
          ">
          ${m.emoji} ${m.label}${inRange && !isActive ? '' : ''}
        </button>`;
      }).join('')}
      <span style="font-size:0.75rem;color:var(--theme-text-muted);margin-left:2px;">
        ${LEVEL_META[activeLevel].name} · Ages ${LEVEL_META[activeLevel].ages}
      </span>
    </div>`;
}
