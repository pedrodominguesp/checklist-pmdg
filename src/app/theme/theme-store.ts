import { inject, Service, signal } from '@angular/core';
import { PoThemeA11yEnum, PoThemeService, PoThemeTypeEnum } from '@po-ui/ng-components';

import { createCockpitTheme, ThemeMode } from './cockpit-theme';

export const THEME_STORAGE_KEY = 'checklist-pmdg:theme';

/** Dark unless the person chose light before. The system colour preference is ignored. */
function readStoredMode(): ThemeMode {
  return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
}

@Service()
export class ThemeStore {
  private readonly poTheme = inject(PoThemeService);
  private readonly current = signal(readStoredMode());

  readonly mode = this.current.asReadonly();

  /** Switches the whole app without reloading and remembers the choice (DÚVIDA-020). */
  toggle(): void {
    this.current.update((mode) => (mode === 'dark' ? 'light' : 'dark'));
    this.apply();
    try {
      localStorage.setItem(THEME_STORAGE_KEY, this.current());
    } catch {
      // ES-04: the choice still holds until the page is closed, without a warning.
    }
  }

  apply(): void {
    const type = this.current() === 'light' ? PoThemeTypeEnum.light : PoThemeTypeEnum.dark;
    // PO-UI would store the whole theme, colours included, so it does not persist anything.
    this.poTheme.setTheme(createCockpitTheme(), type, PoThemeA11yEnum.AA, false);
  }
}
