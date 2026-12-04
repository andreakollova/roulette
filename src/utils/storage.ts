const STORAGE_VERSION = 'v6';

function getKey(key: string): string {
  return `sexy-roulette-${STORAGE_VERSION}-${key}`;
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(getKey(key));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(getKey(key), JSON.stringify(value));
  } catch {
    // Storage full or unavailable
  }
}

export function removeFromStorage(key: string): void {
  try {
    localStorage.removeItem(getKey(key));
  } catch {
    // ignore
  }
}

export function clearAllStorage(): void {
  try {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith('sexy-roulette-'));
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }
}

export function exportData(): string {
  const data: Record<string, unknown> = {};
  Object.keys(localStorage)
    .filter((k) => k.startsWith('sexy-roulette-'))
    .forEach((k) => {
      try {
        data[k] = JSON.parse(localStorage.getItem(k) || '');
      } catch {
        data[k] = localStorage.getItem(k);
      }
    });
  return JSON.stringify(data, null, 2);
}

export function importData(json: string): boolean {
  try {
    const data = JSON.parse(json) as Record<string, unknown>;
    Object.entries(data).forEach(([k, v]) => {
      localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    });
    return true;
  } catch {
    return false;
  }
}
