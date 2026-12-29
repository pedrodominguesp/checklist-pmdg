import { TestBed } from '@angular/core/testing';

import { THEME_STORAGE_KEY, ThemeStore } from './theme-store';

describe('ThemeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('opens in the dark theme when nothing was chosen', () => {
    const store = TestBed.inject(ThemeStore);
    store.apply();

    expect(store.mode()).toBe('dark');
    expect(document.documentElement.classList).toContain('cockpit-dark-AA');
  });

  it('switches between dark and light and saves the choice', () => {
    const store = TestBed.inject(ThemeStore);
    store.apply();

    store.toggle();
    expect(store.mode()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(document.documentElement.classList).toContain('cockpit-light-AA');
    expect(document.documentElement.classList).not.toContain('cockpit-dark-AA');

    store.toggle();
    expect(store.mode()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('opens in the saved theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    const store = TestBed.inject(ThemeStore);
    store.apply();

    expect(store.mode()).toBe('light');
    expect(document.documentElement.classList).toContain('cockpit-light-AA');
  });

  it.each(['', 'blue', 'LIGHT', '{"type":0}'])(
    'opens dark when the saved value is "%s"',
    (value) => {
      localStorage.setItem(THEME_STORAGE_KEY, value);

      expect(TestBed.inject(ThemeStore).mode()).toBe('dark');
    },
  );
});
