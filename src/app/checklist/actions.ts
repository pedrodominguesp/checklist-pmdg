// Rules of the checklist: each one receives the state and returns another.
import { PHASES } from '../aircraft/phases.data';
import { APPROACH_PHASE, GO_AROUND_PHASE, LANDING_PHASE } from '../aircraft/positions';
import { FlightState } from '../flight/flight-state';

import { isDone, pendingFrom } from './progress';

/** CK-02 and CK-03: marking records the time and moves on; unmarking stays. */
export function toggleItem(state: FlightState, item: number, now: number): FlightState {
  const id = PHASES[state.phase].id;
  const marks: Record<number, number> = { ...state.done[id] };
  if (isDone(state, state.phase, item)) {
    delete marks[item];
    return { ...state, done: { ...state.done, [id]: marks }, item };
  }
  marks[item] = now;
  const next = { ...state, done: { ...state.done, [id]: marks } };
  return { ...next, item: pendingFrom(next, next.phase, item) };
}

/** CK-05: opening a phase goes to its first pending item, unless one is given. */
export function goToPhase(state: FlightState, phase: number, item?: number): FlightState {
  // CK-12: the go-around remembers where it came from, however it was opened.
  const returnPhase =
    phase === GO_AROUND_PHASE && state.phase !== GO_AROUND_PHASE ? state.phase : state.returnPhase;
  const target = Math.max(0, Math.min(GO_AROUND_PHASE, phase));
  return { ...state, returnPhase, phase: target, item: item ?? pendingFrom(state, target, 0) };
}

function withoutPhases(state: FlightState, ids: readonly string[]): FlightState {
  const done = Object.fromEntries(Object.entries(state.done).filter(([id]) => !ids.includes(id)));
  return { ...state, done };
}

/** CK-08 */
export function clearPhase(state: FlightState): FlightState {
  return { ...withoutPhases(state, [PHASES[state.phase].id]), item: 0 };
}

/** CK-10: unmarks the go-around list and opens it. */
export function goAround(state: FlightState): FlightState {
  return goToPhase(withoutPhases(state, [PHASES[GO_AROUND_PHASE].id]), GO_AROUND_PHASE, 0);
}

/** CK-13: after a go-around, approach and landing are done again. */
export function secondApproach(state: FlightState): FlightState {
  const ids = [GO_AROUND_PHASE, APPROACH_PHASE, LANDING_PHASE].map((phase) => PHASES[phase].id);
  return goToPhase(withoutPhases(state, ids), APPROACH_PHASE);
}

/** CK-09: alias, unit, voice and tips are kept. */
export function newFlight(state: FlightState): FlightState {
  return goToPhase({ ...state, data: {}, plan: null, done: {} }, 0);
}
