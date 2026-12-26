import { FX } from "./fx";

const STORAGE_KEY = "ny2027_achievements";

type AchievementId =
  | "first_light"
  | "full_tree"
  | "meloman"
  | "predictor"
  | "fireworks"
  | "solidarity_1000";

const ACHIEVEMENT_TITLES: Record<AchievementId, string> = {
  first_light: "Первый огонёк",
  full_tree: "Новогоднее чудо",
  meloman: "Меломан",
  predictor: "Предсказатель",
  fireworks: "Праздничный залп",
  solidarity_1000: "Уровень солидности +1000",
};

let listeners: ((id: AchievementId) => void)[] = [];

export function onUnlock(cb: (id: AchievementId) => void) {
  listeners.push(cb);
  return () => {
    listeners = listeners.filter((l) => l !== cb);
  };
}

export function unlockAchievement(id: AchievementId) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved: Record<string, boolean> = raw ? JSON.parse(raw) : {};
    if (saved[id]) return;
    saved[id] = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // ignore storage errors
  }
  listeners.forEach((cb) => cb(id));
}

export function isUnlocked(id: AchievementId): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    return JSON.parse(raw)[id] === true;
  } catch {
    return false;
  }
}

export function getTitle(id: AchievementId): string {
  return ACHIEVEMENT_TITLES[id] || id;
}

export function triggerEasterEgg() {
  FX.burst(window.innerWidth / 2, window.innerHeight * 0.3, 300);
  setTimeout(() => FX.burst(window.innerWidth * 0.3, window.innerHeight * 0.4, 200), 150);
  setTimeout(() => FX.burst(window.innerWidth * 0.7, window.innerHeight * 0.4, 200), 300);
}
