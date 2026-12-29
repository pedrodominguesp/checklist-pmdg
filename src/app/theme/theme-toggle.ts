import { Component, computed, inject } from '@angular/core';
import { PoButtonModule } from '@po-ui/ng-components';

import { ThemeStore } from './theme-store';

@Component({
  imports: [PoButtonModule],
  selector: 'app-theme-toggle',
  template: `<po-button [p-label]="label()" [p-icon]="icon()" (p-click)="store.toggle()" />`,
})
export class ThemeToggle {
  protected readonly store = inject(ThemeStore);

  /** Names the theme the button switches to. */
  protected readonly label = computed(() =>
    this.store.mode() === 'dark' ? 'Tema claro' : 'Tema escuro',
  );
  protected readonly icon = computed(() =>
    this.store.mode() === 'dark' ? 'an an-sun' : 'an an-moon',
  );
}
