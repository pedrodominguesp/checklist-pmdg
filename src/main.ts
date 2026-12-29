import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { ensureStorage } from './app/theme/safe-storage';

ensureStorage(window);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
