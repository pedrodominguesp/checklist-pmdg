import { inject, Service } from '@angular/core';

import { ChecklistController } from '../checklist/checklist-controller';
import { SearchState } from '../checklist/search-box.state';
import { FlightStore } from '../flight/flight-store';

import { Dialogs } from './dialogs';
import { Windows } from './windows';

/** IF-07 to IF-13 */
@Service()
export class Keyboard {
  private readonly controller = inject(ChecklistController);
  private readonly search = inject(SearchState);
  private readonly store = inject(FlightStore);
  private readonly dialogs = inject(Dialogs);
  private readonly windows = inject(Windows);

  handle(event: KeyboardEvent): void {
    if (this.dialogs.open()) return; // IF-12
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' && target.closest('[data-search]')) {
      // IF-13
      if (event.key === 'Escape') {
        this.search.clear();
        this.controller.refocus();
      }
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey || target.tagName === 'SELECT') return;
    const key = event.key.toLowerCase();
    if (key === '/') {
      event.preventDefault();
      this.search.field?.focus();
      return;
    }
    const searching = !!this.search.query();
    const actions: Record<string, () => void> = {
      g: () => this.controller.goAround(),
      d: () => this.windows.data(),
      l: () => this.windows.limits(),
      m: () => this.windows.weather(),
    };
    if (!searching) {
      Object.assign(actions, {
        arrowleft: () => this.controller.step(-1),
        arrowright: () => this.controller.step(1),
        z: () => this.controller.undo(),
        h: () => this.windows.help(this.store.state().phase, this.store.state().item),
        arrowdown: () => this.controller.moveItem(1),
        arrowup: () => this.controller.moveItem(-1),
      });
    }
    if (Object.hasOwn(actions, key)) {
      event.preventDefault();
      actions[key]();
    } else if (
      (key === ' ' || key === 'enter') &&
      // A button, or the switch of PO-UI, handles the key by itself.
      target.tagName !== 'BUTTON' &&
      target.getAttribute('role') !== 'switch' &&
      !searching
    ) {
      event.preventDefault();
      // DÚVIDA-021: a focused button repeats its click while Enter is held, as in the HTML.
      if (!event.repeat) this.controller.main();
    }
  }
}
