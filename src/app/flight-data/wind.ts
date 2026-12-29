import { FlightData } from '../flight/flight-state';

export interface RunwayWind {
  /** Negative is tailwind. */
  readonly head: number;
  readonly cross: number;
  readonly from: 'curso do ILS' | 'número da pista';
}

const toNumber = (text: string | undefined) => (String(text ?? '').trim() === '' ? NaN : +text!);

/** DV-19 and DV-20: wind on the landing runway, or null when something is missing. */
export function landingWind(data: FlightData): RunwayWind | null {
  const direction = toNumber(data.windDirection);
  const speed = toNumber(data.windSpeed);
  let course = toNumber(data.ilsCourse);
  let from: RunwayWind['from'] = 'curso do ILS';
  // DÚVIDA-012: the ILS course is magnetic and the METAR wind is true. Kept as in the HTML.
  if (isNaN(course)) {
    course = parseInt(data.arrivalRunway ?? '') * 10;
    from = 'número da pista';
  }
  if (isNaN(direction) || isNaN(speed) || isNaN(course)) return null;
  const angle = ((direction - course) * Math.PI) / 180;
  return {
    head: Math.round(speed * Math.cos(angle)),
    cross: Math.round(Math.abs(speed * Math.sin(angle))),
    from,
  };
}
