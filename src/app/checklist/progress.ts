import { ChecklistItem } from '../aircraft/models';
import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE } from '../aircraft/positions';
import { FlightState } from '../flight/flight-state';

/** CK-01: the go-around list is not part of the total. */
export const TOTAL_ITEMS = PHASES.slice(0, GO_AROUND_PHASE).reduce(
  (sum, phase) => sum + phase.items.length,
  0,
);

export function isDone(state: FlightState, phase: number, item: number): boolean {
  return state.done[PHASES[phase].id]?.[item] !== undefined;
}

export function doneCount(state: FlightState, phase: number): number {
  return PHASES[phase].items.filter((_, item) => isDone(state, phase, item)).length;
}

export function isComplete(state: FlightState, phase: number): boolean {
  return doneCount(state, phase) === PHASES[phase].items.length;
}

/** First pending item from the given one, going back to the start; the last item if none. */
export function pendingFrom(state: FlightState, phase: number, item: number): number {
  const length = PHASES[phase].items.length;
  for (let step = 0; step < length; step++) {
    const index = (item + step) % length;
    if (!isDone(state, phase, index)) return index;
  }
  return length - 1;
}

/** First incomplete phase of the sequence, or -1. */
export function firstOpenPhase(state: FlightState): number {
  return PHASES.findIndex((_, phase) => phase < GO_AROUND_PHASE && !isComplete(state, phase));
}

export function totalDone(state: FlightState): number {
  return PHASES.slice(0, GO_AROUND_PHASE).reduce((sum, _, p) => sum + doneCount(state, p), 0);
}

export function itemName(item: ChecklistItem): string {
  return item.action ? `${item.name}: ${item.action}` : item.name;
}

/** The item the main button marks. */
export function targetItem(state: FlightState): number {
  return isDone(state, state.phase, state.item)
    ? pendingFrom(state, state.phase, state.item)
    : state.item;
}
