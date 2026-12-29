import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { PoLanguageService } from '@po-ui/ng-components';

import { ThemeStore } from './theme/theme-store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideAppInitializer(() => {
      inject(ThemeStore).apply();
      // The screen is in Portuguese whatever the browser language is.
      inject(PoLanguageService).setLanguage('pt-BR');
    }),
  ],
};
