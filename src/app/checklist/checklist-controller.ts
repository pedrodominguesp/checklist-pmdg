import { inject, Service } from '@angular/core';

import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE, LAST_PHASE } from '../aircraft/positions';
import { FlightState } from '../flight/flight-state';
import { FlightStore } from '../flight/flight-store';
import { Speech } from '../shell/speech';

import { clearPhase, goAround, goToPhase, newFlight, secondApproach, toggleItem } from './actions';
import { firstOpenPhase, isComplete, targetItem } from './progress';
import { ScreenEffects } from './screen-effects';
import { SearchState } from './search-box.state';

/** What the person does on the checklist: rule, save, focus and voice. */
@Service()
export class ChecklistController {
  private readonly store = inject(FlightStore);
  private readonly search = inject(SearchState);
  private readonly screen = inject(ScreenEffects);
  private readonly speech = inject(Speech);

  private readonly state = this.store.state;

  toggle(item: number): void {
    this.store.remember();
    this.apply((state) => toggleItem(state, item, Date.now()));
  }

  goTo(phase: number, item?: number): void {
    this.search.clear();
    this.apply((state) => goToPhase(state, phase, item));
    if (item === undefined) this.screen.showPhaseTitle(false);
  }

  goAround(): void {
    if (this.state().phase === GO_AROUND_PHASE) return;
    this.store.remember();
    this.search.clear();
    this.apply(goAround);
    this.screen.showPhaseTitle(true);
  }

  newFlight(): void {
    this.store.remember(['data', 'plan']);
    this.search.clear();
    this.apply(newFlight);
    this.screen.showPhaseTitle(false);
  }

  clearPhase(): void {
    this.store.remember();
    this.apply(clearPhase);
  }

  undo(): void {
    if (!this.store.undo()) return;
    this.search.clear();
    this.commit();
  }

  /** ← → and the footer buttons. From the go-around, back goes to where it came from. */
  step(direction: -1 | 1): void {
    const { phase, returnPhase } = this.state();
    if (phase === GO_AROUND_PHASE) {
      if (direction < 0) this.goTo(returnPhase);
      return;
    }
    const next = phase + direction;
    if (next >= 0 && next <= LAST_PHASE) this.goTo(next);
  }

  /** ↑ ↓ */
  moveItem(direction: -1 | 1): void {
    this.apply((state) => {
      const last = PHASES[state.phase].items.length - 1;
      return { ...state, item: Math.max(0, Math.min(last, state.item + direction)) };
    });
  }

  /** CK-06 and CK-13: the main button, Space and Enter. */
  main(): void {
    const state = this.state();
    if (!isComplete(state, state.phase)) {
      this.toggle(targetItem(state));
      return;
    }
    if (state.phase === GO_AROUND_PHASE) {
      this.store.remember();
      this.search.clear();
      this.apply(secondApproach);
      this.screen.showPhaseTitle(false);
      return;
    }
    if (state.phase < LAST_PHASE) {
      this.goTo(state.phase + 1);
      return;
    }
    const open = firstOpenPhase(state);
    if (open < 0) this.newFlight();
    else this.goTo(open);
  }

  goToFirstOpen(): void {
    this.goTo(firstOpenPhase(this.state()));
  }

  toggleTips(): void {
    this.store.update((state) => ({ ...state, tips: !state.tips }));
  }

  /** IF-14: turning the voice on reads the current item. */
  toggleVoice(): void {
    this.store.update((state) => ({ ...state, voice: !state.voice }));
    this.speech.speak(this.state());
  }

  /** Saves and puts focus back on the current item. */
  refocus(): void {
    this.commit();
  }

  private apply(rule: (state: FlightState) => FlightState): void {
    this.store.set(rule);
    this.commit();
  }

  private commit(): void {
    this.store.save();
    const state = this.state();
    this.screen.focusCurrent(isComplete(state, state.phase));
    this.speech.speak(state);
  }
}
