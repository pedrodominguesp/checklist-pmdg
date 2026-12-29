import { computed, Service, signal } from '@angular/core';

import { FlightState } from './flight-state';
import { loadFlight, saveFlight } from './flight-storage';
import { ExtraKey, pushHistory, restore, snapshot } from './history';

/** The only holder of the flight state: applies rules, saves and undoes. */
@Service()
export class FlightStore {
  private readonly current = signal(loadFlight(localStorage));
  private readonly history = signal<readonly string[]>([]);

  readonly state = this.current.asReadonly();
  readonly canUndo = computed(() => this.history().length > 0);

  /** Changes the state and saves it (ES-03). */
  update(rule: (state: FlightState) => FlightState): void {
    this.set(rule);
    this.save();
  }

  /** Changes the state without saving: it goes along with the next save. */
  set(rule: (state: FlightState) => FlightState): void {
    this.current.update(rule);
  }

  save(): void {
    saveFlight(localStorage, this.current());
  }

  /** Records the state before an action that can be undone (ES-06). */
  remember(extras: readonly ExtraKey[] = []): void {
    const entry = snapshot(this.current(), extras);
    this.history.update((history) => pushHistory(history, entry));
  }

  /** Returns whether there was something to undo. */
  undo(): boolean {
    const history = this.history();
    const entry = history.at(-1);
    if (entry === undefined) return false;
    this.history.set(history.slice(0, -1));
    this.set((state) => restore(state, entry));
    return true;
  }
}
