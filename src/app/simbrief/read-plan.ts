// Turns the plan of SimBrief into the fields of "Dados do voo". Only what the plan brought (SB-05).
import { FIELDS } from '../aircraft/fields.data';
import { FieldKey } from '../aircraft/models';
import { AIRCRAFT_TYPE } from '../aircraft/positions';
import { FlightData, PlanExtras, RunwayCourse, WeightUnit } from '../flight/flight-state';
import { fullRoute } from '../flight-data/route';
import { parseMetar } from '../weather/metar';

export interface ImportedPlan {
  readonly data: FlightData;
  readonly isExpectedType: boolean;
  readonly type: string;
  readonly unit: WeightUnit;
  /** When the plan was generated; NaN if the plan does not say. */
  readonly generatedAt: number;
  readonly captain: string;
  readonly registration: string;
  readonly aircraftName: string;
  readonly scheduledOff: number;
  readonly extras: PlanExtras;
}

type Json = Record<string, unknown>;

/** An object of the answer, or an empty one: missing parts must not break the reading. */
export function record(value: unknown): Json {
  return value && typeof value === 'object' ? (value as Json) : {};
}

/** An empty field arrives as [] or {}. */
export function text(value: unknown): string {
  return typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';
}

/** A list that may arrive as a single object, or not at all. */
function list(value: unknown): Json[] {
  return ([] as unknown[]).concat(value || []).map(record);
}

function courses(performance: Json): RunwayCourse[] {
  return list(performance['runway'])
    .map((r) => ({ id: text(r['identifier']), course: +text(r['true_course']) }))
    .filter((r) => r.id && r.course);
}

export function readPlan(answer: unknown): ImportedPlan {
  const plan = record(answer);
  const general = record(plan['general']);
  const weights = record(plan['weights']);
  const fuel = record(plan['fuel']);
  const origin = record(plan['origin']);
  const destination = record(plan['destination']);
  const aircraft = record(plan['aircraft']);
  const tlr = record(plan['tlr']);
  const takeoff = record(tlr['takeoff']);
  const landing = record(tlr['landing']);
  const params = record(plan['params']);
  const times = record(plan['times']);

  const data: Partial<Record<FieldKey, string>> = {};
  const put = (key: FieldKey, value: unknown) => {
    const typed = text(value);
    if (typed) data[key] = typed;
  };

  const alternate = list(plan['alternate'])[0] ?? {};
  const type = text(aircraft['icaocode'] || aircraft['icao_code']);
  const isExpectedType = type === AIRCRAFT_TYPE;

  put('origin', origin['icao_code']);
  put('destination', destination['icao_code']);
  put('alternate', alternate['icao_code']);
  put('departureRunway', origin['plan_rwy']);
  put('arrivalRunway', destination['plan_rwy']);
  put('flightNumber', record(plan['atc'])['callsign']);
  put('sid', general['sid_ident']);
  put('costIndex', general['costindex']);
  if (data.origin && data.destination) data.route = fullRoute(text(general['route']), data);
  const windDirection = text(general['avg_wind_dir']);
  const windSpeed = text(general['avg_wind_spd']);
  if (windDirection && windSpeed) {
    data.cruiseWind = `${windDirection.padStart(3, '0')}°/${windSpeed.padStart(3, '0')}`;
  }
  const navlog = record(plan['navlog'])['fix'] || plan['navlog'];
  put('topOfClimbOat', list(navlog).find((fix) => text(fix['ident']) === 'TOC')?.['oat']);
  // DÚVIDA-015: FL only from 18.000 feet up, as in the HTML (SB-12).
  const altitude = +text(general['initial_altitude']);
  if (altitude) {
    data.cruiseAltitude = altitude >= 18000 ? `FL${Math.round(altitude / 100)}` : String(altitude);
  }
  const transitionAltitude = +text(origin['trans_alt']);
  const transitionLevel = +text(destination['trans_level']);
  if (transitionAltitude) data.transitionAltitude = String(transitionAltitude);
  if (transitionLevel) {
    data.transitionLevel = `FL${String(Math.round(transitionLevel / 100)).padStart(3, '0')}`;
  }
  put('destinationElevation', destination['elevation']);
  put('zfw', weights['est_zfw']);
  put('fuel', fuel['plan_ramp']);
  put('taxiWeight', weights['est_ramp']);
  put('takeoffWeight', weights['est_tow']);
  put('landingWeight', weights['est_ldw']);
  // SB-11: alternate fuel plus final reserve.
  const reserves = (+text(fuel['alternate_burn']) || 0) + (+text(fuel['reserve']) || 0);
  if (reserves) data.reserves = String(reserves);

  // SB-13: QNH and arrival wind come from the METAR inside the plan.
  const departureWeather = text(origin['metar']) ? parseMetar(text(origin['metar'])) : null;
  const arrivalWeather = text(destination['metar']) ? parseMetar(text(destination['metar'])) : null;
  if (departureWeather?.qnh) data.originQnh = departureWeather.qnh;
  if (arrivalWeather?.qnh) data.destinationQnh = arrivalWeather.qnh;
  if (arrivalWeather?.wind && arrivalWeather.wind.direction !== null) {
    data.windDirection = String(arrivalWeather.wind.direction);
    data.windSpeed = String(arrivalWeather.wind.speed);
  }

  const landingRunway = list(landing['runway']).find(
    (r) => text(r['identifier']) === data.arrivalRunway,
  );
  if (landingRunway) {
    put('ilsFrequency', landingRunway['ils_frequency']);
    put('ilsCourse', landingRunway['magnetic_course']);
  }

  // SB-08 and SB-09: speeds and flaps only for the expected airplane.
  if (isExpectedType) {
    const flaps = (value: unknown) => text(value).replace(/\D/g, '');
    const runway = list(takeoff['runway']).find(
      (r) => text(r['identifier']) === data.departureRunway,
    );
    if (runway) {
      put('v1', runway['speeds_v1']);
      put('vr', runway['speeds_vr']);
      put('v2', runway['speeds_v2']);
      const setting = flaps(runway['flap_setting']);
      if (FIELDS.takeoffFlaps.options!.includes(setting)) data.takeoffFlaps = setting;
    }
    const wet = text(record(landing['conditions'])['surface_condition']) === 'wet';
    const distance = landing[wet ? 'distance_wet' : 'distance_dry'];
    if (distance) {
      put('vref', record(distance)['speeds_vref']);
      const setting = flaps(record(distance)['flap_setting']);
      if (FIELDS.landingFlaps.options!.includes(setting)) data.landingFlaps = setting;
    }
  }

  return {
    data,
    isExpectedType,
    type,
    unit: /^lb/i.test(text(params['units'])) ? 'lb' : 'kg',
    generatedAt: Date.parse(text(params['time_generated'])),
    captain: text(record(plan['crew'])['cpt']),
    registration: text(aircraft['reg']),
    aircraftName: text(aircraft['name']),
    scheduledOff: Date.parse(text(times['sched_out'])),
    extras: {
      runways: {
        [String(data.origin)]: courses(takeoff),
        [String(data.destination)]: courses(landing),
      },
      eta: Date.parse(text(times['est_on'])) || null,
    },
  };
}
