import { Component, inject } from '@angular/core';

import { ChecklistView } from './checklist/checklist-view';
import { FooterBar } from './checklist/footer-bar';
import { PhaseNav } from './checklist/phase-nav';
import { DataWindow } from './flight-data/data-window';
import { HelpWindow } from './help/help-window';
import { LimitsWindow } from './limits/limits-window';
import { Dialogs } from './shell/dialogs';
import { Header } from './shell/header';
import { Keyboard } from './shell/keyboard';
import { Profile } from './shell/profile';
import { WeatherWindow } from './weather/weather-window';

@Component({
  imports: [
    ChecklistView,
    DataWindow,
    FooterBar,
    Header,
    HelpWindow,
    LimitsWindow,
    PhaseNav,
    Profile,
    WeatherWindow,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  host: { '(window:keydown)': 'keyboard.handle($event)' },
})
export class App {
  protected readonly dialogs = inject(Dialogs);
  protected readonly keyboard = inject(Keyboard);
}
