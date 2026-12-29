// Joins the answers of the services, and what the person may take to the checklist.
import { FlightState } from '../flight/flight-state';

import { Airport } from './airports';
import { Metar, parseMetar, Wind } from './metar';

/** The lines of an answer that are reports of the airport. */
export function reportLines(answer: string, icao: string): string[] {
  return answer
    .split('\n')
    .map((line) => line.replace(/=\s*$/, '').trim())
    .filter((line) => line.startsWith(icao));
}

/** MT-01: both sources, without repeating a time; the newest first. */
export function mergeReports(current: readonly string[], history: readonly string[]): Metar[] {
  const seen = new Set<number>();
  return [...current, ...[...history].reverse()]
    .map(parseMetar)
    .filter((report) => {
      if (!report.observedAt || seen.has(report.observedAt)) return false;
      seen.add(report.observedAt);
      return true;
    })
    .sort((a, b) => b.observedAt! - a.observedAt!);
}

export interface RunwayComponents {
  readonly head: number;
  readonly cross: number;
  readonly gustCross: number;
  readonly side: 'da direita' | 'da esquerda';
}

/** MT-12 and MT-14: the wind over one runway course. */
export function components(wind: Wind, course: number): RunwayComponents {
  const angle = ((wind.direction! - course) * Math.PI) / 180;
  return {
    head: Math.round(wind.speed * Math.cos(angle)),
    cross: Math.round(Math.abs(wind.speed * Math.sin(angle))),
    gustCross: wind.gust ? Math.round(Math.abs(wind.gust * Math.sin(angle))) : 0,
    side: Math.sin(angle) > 0 ? 'da direita' : 'da esquerda',
  };
}

/** MT-17 and MT-18: the origin takes the QNH; the destination, QNH and mean wind. */
export function useReport(state: FlightState, report: Metar, kind: Airport['kind']): FlightState {
  const data = { ...state.data };
  if (kind === 'origin') {
    data.originQnh = report.qnh;
  } else {
    data.destinationQnh = report.qnh;
    // DÚVIDA-013: the gust is left out, as in the HTML.
    if (report.wind && report.wind.direction !== null) {
      data.windDirection = String(report.wind.direction);
      data.windSpeed = String(report.wind.speed);
    } else {
      delete data.windDirection;
      delete data.windSpeed;
    }
  }
  return { ...state, data };
}
