import { FlightState } from './flight-state';

/** ES-08: kept only while the page is open. */
export const HISTORY_LIMIT = 200;

/** What a single action may change besides the position and the marks. */
export type ExtraKey = 'data' | 'plan' | 'unit';

/** The state before an action, as text so that later changes cannot touch it. */
export function snapshot(state: FlightState, extras: readonly ExtraKey[] = []): string {
  const { phase, item, returnPhase, done } = state;
  return JSON.stringify({
    phase,
    item,
    returnPhase,
    done,
    ...Object.fromEntries(extras.map((key) => [key, state[key]])),
  });
}

export function pushHistory(history: readonly string[], entry: string): string[] {
  return [...history, entry].slice(-HISTORY_LIMIT);
}

/** ES-09: the whole saved values come back, edits made after the action included. */
export function restore(state: FlightState, entry: string): FlightState {
  return { ...state, ...(JSON.parse(entry) as Partial<FlightState>) };
}
