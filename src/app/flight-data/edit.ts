// Rules for what the person types in "Dados do voo".
import { WEIGHT_FIELDS } from '../aircraft/fields.data';
import { FieldKey } from '../aircraft/models';
import { FlightData, FlightState, WeightUnit } from '../flight/flight-state';

import { fullRoute } from './route';
import { KG_PER_POUND, weight } from './weights';

/** Changing one of these by hand updates the ends of the route. */
const ROUTE_ENDS: readonly FieldKey[] = [
  'origin',
  'destination',
  'departureRunway',
  'arrivalRunway',
];

/** DV-01: the value is saved trimmed; an empty one removes the field. */
export function editField(state: FlightState, key: FieldKey, typed: string): FlightState {
  const value = typed.trim();
  if (value === (state.data[key] ?? '')) return state;
  const data: Partial<Record<FieldKey, string>> = { ...state.data };
  if (value) data[key] = value;
  else delete data[key];
  return { ...state, data };
}

/** DV-02: converts the six weights and rounds to integers. What is not a number stays. */
export function changeUnit(state: FlightState, unit: WeightUnit): FlightState {
  if (unit === state.unit) return state;
  const data: Partial<Record<FieldKey, string>> = { ...state.data };
  for (const key of WEIGHT_FIELDS) {
    const value = weight(data, key);
    if (isNaN(value)) continue;
    data[key] = String(Math.round(unit === 'kg' ? value * KG_PER_POUND : value / KG_PER_POUND));
  }
  return { ...state, unit, data };
}

/** DV-05: called when the person leaves a field. */
export function updateRouteEnds(state: FlightState, key: FieldKey): FlightState {
  const data: FlightData = state.data;
  if (!data.route || !ROUTE_ENDS.includes(key)) return state;
  return { ...state, data: { ...data, route: fullRoute(data.route, data) } };
}
