const STORAGE_KEY_VISITS = 'laricode_resources_site_visits';
const STORAGE_KEY_SKILL_CLICKS = 'laricode_resources_skill_clicks';
const SESSION_KEY_VISITED = 'laricode_resources_session_visited';

export interface AnalyticsSnapshot {
  siteVisits: number;
  skillClicks: Record<string, number>;
}

function safeReadNumber(key: string, fallback = 0): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function safeReadRecord(key: string): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  if (typeof window === 'undefined') {
    return { siteVisits: 0, skillClicks: {} };
  }
  return {
    siteVisits: safeReadNumber(STORAGE_KEY_VISITS, 0),
    skillClicks: safeReadRecord(STORAGE_KEY_SKILL_CLICKS),
  };
}

/**
 * Increments the site visit counter once per browser session.
 */
export function trackSiteVisit(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const current = safeReadNumber(STORAGE_KEY_VISITS, 0);
    const alreadyVisited = window.sessionStorage.getItem(SESSION_KEY_VISITED) === '1';
    if (alreadyVisited && current > 0) {
      return current;
    }
    const next = current + 1;
    window.localStorage.setItem(STORAGE_KEY_VISITS, String(next));
    window.sessionStorage.setItem(SESSION_KEY_VISITED, '1');
    return next;
  } catch {
    return 1;
  }
}

/**
 * Increments the click/access counter for a specific skill command.
 */
export function trackSkillClick(command: string): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const current = safeReadRecord(STORAGE_KEY_SKILL_CLICKS);
    const next: Record<string, number> = {
      ...current,
      [command]: (current[command] ?? 0) + 1,
    };
    window.localStorage.setItem(STORAGE_KEY_SKILL_CLICKS, JSON.stringify(next));
    return next;
  } catch {
    return {};
  }
}
