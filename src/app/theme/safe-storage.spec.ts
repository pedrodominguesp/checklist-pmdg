import { ensureStorage } from './safe-storage';

function blockedWindow(): Window {
  return Object.defineProperty({}, 'localStorage', {
    configurable: true,
    get: () => {
      throw new DOMException('blocked', 'SecurityError');
    },
  }) as Window;
}

describe('ensureStorage (ES-04)', () => {
  it('keeps the browser storage when it works', () => {
    const storage = window.localStorage;
    ensureStorage(window);

    expect(window.localStorage).toBe(storage);
  });

  it('uses a storage in memory when access is blocked', () => {
    const target = blockedWindow();
    ensureStorage(target);
    target.localStorage.setItem('key', 'value');

    expect(target.localStorage.getItem('key')).toBe('value');
    expect(target.localStorage.getItem('other')).toBeNull();
  });

  it('keeps what can still be read when the storage is full', () => {
    const full = {
      saved: 'yes',
      setItem: () => {
        throw new DOMException('full', 'QuotaExceededError');
      },
    };
    const target = Object.defineProperty({}, 'localStorage', {
      configurable: true,
      value: full,
    }) as Window;
    ensureStorage(target);

    expect(target.localStorage.getItem('saved')).toBe('yes');
  });
});
