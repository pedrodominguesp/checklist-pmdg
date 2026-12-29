/**
 * Keeps the app working when the browser does not allow saving (ES-04).
 *
 * PO-UI reads and writes `localStorage` without guarding it, so a blocked storage would
 * stop the theme from being applied. In that case `localStorage` is replaced by one kept
 * in memory, which lasts until the page is closed. Must run before the app starts.
 */
export function ensureStorage(target: Window): void {
  const probe = 'checklist-pmdg:probe';
  try {
    target.localStorage.setItem(probe, probe);
    target.localStorage.removeItem(probe);
  } catch {
    Object.defineProperty(target, 'localStorage', {
      configurable: true,
      value: createMemoryStorage(readEntries(target)),
    });
  }
}

/** A full storage cannot be written but can still be read, so saved choices are kept. */
function readEntries(target: Window): [string, string][] {
  try {
    return Object.entries<string>({ ...target.localStorage });
  } catch {
    return [];
  }
}

function createMemoryStorage(entries: [string, string][]): Storage {
  const data = new Map(entries);
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  };
}
