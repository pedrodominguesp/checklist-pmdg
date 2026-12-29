// Names of the HTML mapped to the names of the code, to compare the two (DÚVIDA-017).
import { FieldKey, FlightEvent } from '../app/aircraft/models';

export const HTML_FIELD_KEYS: Readonly<Record<string, FieldKey>> = {
  rota: 'route',
  crzw: 'cruiseWind',
  oat: 'topOfClimbOat',
  dep: 'origin',
  arr: 'destination',
  rwy: 'departureRunway',
  sid: 'sid',
  sqk: 'squawk',
  qnh: 'originQnh',
  ialt: 'initialAltitude',
  crz: 'cruiseAltitude',
  altn: 'alternate',
  cs: 'flightNumber',
  ci: 'costIndex',
  ta: 'transitionAltitude',
  tl: 'transitionLevel',
  com: 'comFrequencies',
  tofl: 'takeoffFlaps',
  trim: 'trim',
  v1: 'v1',
  vr: 'vr',
  v2: 'v2',
  elev: 'destinationElevation',
  dalt: 'descentAltitude',
  arw: 'arrivalRunway',
  aqnh: 'destinationQnh',
  wdir: 'windDirection',
  wspd: 'windSpeed',
  ils: 'ilsFrequency',
  crs: 'ilsCourse',
  min: 'minimums',
  vref: 'vref',
  lfl: 'landingFlaps',
  ab: 'autobrake',
  gaalt: 'goAroundAltitude',
  fuel: 'fuel',
  resv: 'reserves',
  zfw: 'zfw',
  tw: 'taxiWeight',
  tow: 'takeoffWeight',
  lw: 'landingWeight',
};

export const HTML_EVENTS: Readonly<Record<FlightEvent, string>> = {
  offBlocks: 'Calços fora',
  takeoff: 'Decolagem',
  landing: 'Pouso',
  onBlocks: 'Calços',
};

/** The same values under the names of the code, keeping the order. */
export function fromHtmlFields(values: Record<string, string>): Partial<Record<FieldKey, string>> {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [HTML_FIELD_KEYS[key], value]),
  );
}

export function toHtmlFields(values: Partial<Record<FieldKey, string>>): Record<string, string> {
  const names = Object.fromEntries(Object.entries(HTML_FIELD_KEYS).map(([a, b]) => [b, a]));
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [names[key], value as string]),
  );
}
