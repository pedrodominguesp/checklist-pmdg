import { Component } from '@angular/core';

import { ThemeToggle } from './theme/theme-toggle';

@Component({
  imports: [ThemeToggle],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
