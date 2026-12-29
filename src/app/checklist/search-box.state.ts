import { computed, Service, signal } from '@angular/core';

import { search } from './search';

/** The search field: what was typed and how to clear or focus it. */
@Service()
export class SearchState {
  private readonly typed = signal('');

  readonly query = computed(() => this.typed().trim());
  readonly hits = computed(() => search(this.query()));

  /** Set by the component that shows the field. */
  field?: { clear(): void; focus(): void };

  type(value: string): void {
    this.typed.set(value);
  }

  clear(): void {
    this.typed.set('');
    this.field?.clear();
  }
}
