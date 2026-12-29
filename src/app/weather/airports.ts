// The airports of the flight and the runways known for each.
import { FieldKey } from '../aircraft/models';
import { CRUISE_PHASE } from '../aircraft/positions';
import { FlightState, RunwayCourse } from '../flight/flight-state';

export interface Airport {
  readonly icao: string;
  readonly label: 'Origem' | 'Destino' | 'Alternativa';
  readonly kind: 'origin' | 'destination' | 'alternate';
  readonly runway: string;
}

export const ICAO = /^[A-Z][A-Z0-9]{3}$/;

const PLACES: readonly (readonly [Airport['kind'], Airport['label'], FieldKey | null])[] = [
  ['origin', 'Origem', 'departureRunway'],
  ['destination', 'Destino', 'arrivalRunway'],
  ['alternate', 'Alternativa', null],
];

export function airports(state: FlightState): Airport[] {
  return PLACES.map(([kind, label, runway]) => ({
    icao: (state.data[kind] ?? '').toUpperCase(),
    label,
    kind,
    runway: (runway && state.data[runway]) || '',
  })).filter((airport) => ICAO.test(airport.icao));
}

/** True courses from the SimBrief plan (MT-12). */
export function runwaysOf(state: FlightState, icao: string): readonly RunwayCourse[] {
  return state.plan?.runways?.[icao] ?? [];
}

/**
 * MT-03: the airport seen last, if it belongs to the flight; otherwise the destination from the
 * cruise on, and the origin before that.
 */
export function airportToOpen(state: FlightState, last: string): string {
  const all = airports(state);
  const chosen =
    all.find((a) => a.icao === last) ||
    (state.phase >= CRUISE_PHASE && all.find((a) => a.kind === 'destination')) ||
    all[0];
  return chosen ? chosen.icao : last;
}
