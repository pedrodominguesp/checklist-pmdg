import { Component, input } from '@angular/core';

/** A notice inside the page or a window. PO-UI has no inline alert component. */
@Component({
  selector: 'app-message',
  template: '<ng-content />',
  styles: `
    :host {
      display: block;
      margin-block-start: 8px;
      padding: 8px 12px;
      border-inline-start: 4px solid var(--color-cockpit-caution);
      background: var(--color-page-background-color-page);
    }

    :host([data-level='limit']) {
      border-inline-start-color: var(--color-cockpit-limit);
    }

    :host([data-level='done']) {
      border-inline-start-color: var(--color-cockpit-done);
    }
  `,
  host: { '[attr.data-level]': 'level()' },
})
export class Message {
  readonly level = input<'limit' | 'caution' | 'done'>('caution');
}
