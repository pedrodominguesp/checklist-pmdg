import { Component, computed, inject, input } from '@angular/core';

import { PHASES } from '../aircraft/phases.data';
import { FlightStore } from '../flight/flight-store';
import { Windows } from '../shell/windows';

import { ChecklistController } from './checklist-controller';
import { chips } from './chips';
import { isComplete, isDone, itemName } from './progress';

/**
 * One line of the checklist and its help button: an own component, because
 * po-checkbox has no dotted leader, note, tip or values.
 */
@Component({
  selector: 'app-item-row',
  templateUrl: './item-row.html',
  styleUrl: './item-row.css',
})
export class ItemRow {
  readonly phase = input.required<number>();
  readonly item = input.required<number>();
  /** In a search result the row goes to the item instead of marking it. */
  readonly found = input(false);

  private readonly store = inject(FlightStore);
  private readonly controller = inject(ChecklistController);
  private readonly windows = inject(Windows);

  protected readonly data = computed(() => PHASES[this.phase()].items[this.item()]);
  protected readonly phaseTitle = computed(() => PHASES[this.phase()].title);
  protected readonly name = computed(() => itemName(this.data()));
  protected readonly done = computed(() => isDone(this.store.state(), this.phase(), this.item()));
  protected readonly current = computed(() => {
    const state = this.store.state();
    return !this.found() && !isComplete(state, state.phase) && this.item() === state.item;
  });
  protected readonly values = computed(() => chips(this.data().fields, this.store.state()));
  protected readonly tip = computed(() => (this.store.state().tips ? this.data().tip : ''));
  /** A line without action that is not a sub item is something to say. */
  protected readonly call = computed(
    () => !this.data().action && !this.data().name.startsWith('-'),
  );

  protected press(): void {
    if (this.found()) this.controller.goTo(this.phase(), this.item());
    else this.controller.toggle(this.item());
  }

  protected help(): void {
    this.windows.help(this.phase(), this.item());
  }
}
