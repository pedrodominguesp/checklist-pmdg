import { PHASES } from '../aircraft/phases.data';
import { pendingFrom } from '../checklist/progress';

import { FlightState, INITIAL_STATE } from './flight-state';

/** A new key: data saved by the HTML version is not read (DÚVIDA-005). */
export const FLIGHT_STORAGE_KEY = 'checklist-pmdg:flight';

/** The saved flight, or an empty one when there is none or it cannot be read (ES-05). */
export function loadFlight(storage: Pick<Storage, 'getItem'>): FlightState {
  let state = INITIAL_STATE;
  try {
    const saved = JSON.parse(storage.getItem(FLIGHT_STORAGE_KEY) ?? 'null');
    if (saved?.done) state = { ...INITIAL_STATE, ...saved };
  } catch {
    // ES-05: unreadable data is ignored.
  }
  if (!PHASES[state.phase]) state = { ...state, phase: 0 };
  if (!PHASES[state.phase].items[state.item]) {
    state = { ...state, item: pendingFrom(state, state.phase, 0) };
  }
  return state;
}

/** ES-04: when the browser does not allow saving, the checklist goes on without a warning. */
export function saveFlight(storage: Pick<Storage, 'setItem'>, state: FlightState): void {
  try {
    storage.setItem(FLIGHT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ES-04
  }
}
