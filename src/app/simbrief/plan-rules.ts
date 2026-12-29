// What the confirmation shows and what the confirmed import does.
import { FIELDS, WEIGHT_FIELDS } from '../aircraft/fields.data';
import { FieldKey } from '../aircraft/models';
import { FlightData, FlightState } from '../flight/flight-state';
import { ago, utc } from '../weather/time';

import { ImportedPlan } from './read-plan';

/** SB-06: typed values the plan does not bring are only good for the same route. */
export function leftovers(plan: ImportedPlan, typed: FlightData): FieldKey[] {
  const fresh = plan.data;
  const sameRoute =
    (!typed.origin || typed.origin === fresh.origin) &&
    (!typed.destination || typed.destination === fresh.destination);
  if (sameRoute) return [];
  return (Object.keys(typed) as FieldKey[]).filter((key) => FIELDS[key] && !fresh[key]);
}

export interface Change {
  readonly name: string;
  readonly before: string;
  readonly after?: string;
}

/** SB-02 to SB-04, SB-08 and SB-10: everything shown before confirming. */
export interface PlanSummary {
  readonly route: string;
  readonly rows: readonly (readonly [string, string])[];
  readonly fullRoute: string;
  readonly wrongType: string;
  readonly age: string;
  readonly replaced: readonly Change[];
  readonly erased: readonly Change[];
  readonly toFill: readonly string[];
}

const TWELVE_HOURS = 432e5;
const BY_HAND: readonly FieldKey[] = [
  'squawk',
  'trim',
  'initialAltitude',
  'minimums',
  'goAroundAltitude',
];

export function summarize(plan: ImportedPlan, state: FlightState): PlanSummary {
  const fresh = plan.data;
  const typed = state.data;
  const label = (key: FieldKey) => FIELDS[key].label || key;
  const erased = leftovers(plan, typed);
  const missing: FieldKey[] = [
    ...BY_HAND,
    ...(fresh.v1 ? [] : (['v1', 'vr', 'v2'] as const)),
    ...(fresh.vref ? [] : (['vref'] as const)),
  ];
  const rows: [string, string | undefined][] = [
    ['Voo', fresh.flightNumber],
    ['Comandante', plan.captain],
    ['Avião', [plan.aircraftName || plan.type, plan.registration].filter(Boolean).join(' · ')],
    ['Plano gerado', plan.generatedAt ? `${ago(plan.generatedAt)} (${utc(plan.generatedAt)})` : ''],
    ['Saída prevista', plan.scheduledOff ? utc(plan.scheduledOff) : ''],
    ['Alternativa', fresh.alternate],
  ];
  return {
    route: `${fresh.origin || '?'} → ${fresh.destination || '?'}`,
    rows: rows.filter((row): row is [string, string] => !!row[1]),
    fullRoute: fresh.route ?? '',
    wrongType: plan.isExpectedType ? '' : plan.type || 'outro avião',
    age: Date.now() - plan.generatedAt > TWELVE_HOURS ? ago(plan.generatedAt) : '',
    replaced: (Object.keys(fresh) as FieldKey[])
      .filter((key) => typed[key] && typed[key] !== fresh[key])
      .map((key) => ({ name: label(key), before: typed[key]!, after: fresh[key] })),
    erased: erased.map((key) => ({ name: label(key), before: typed[key]! })),
    toFill: missing.filter((key) => !typed[key] || erased.includes(key)).map(label),
  };
}

/** SB-05 to SB-07: the confirmed import. */
export function applyPlan(state: FlightState, plan: ImportedPlan): FlightState {
  const kept: Partial<Record<FieldKey, string>> = { ...state.data };
  for (const key of leftovers(plan, state.data)) delete kept[key];
  // Typed weights the plan did not bring cannot follow a change of unit.
  if (state.unit !== plan.unit) {
    for (const key of WEIGHT_FIELDS) {
      if (kept[key] && !plan.data[key]) delete kept[key];
    }
  }
  return { ...state, unit: plan.unit, data: { ...kept, ...plan.data }, plan: plan.extras };
}
