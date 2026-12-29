import { FlightData } from '../flight/flight-state';

const AIRPORT_END = /^[A-Z]{4}(\/\w+)?$/;

/** DV-05: the route with its ends as ICAO/runway and no loose DCT at the ends. */
export function fullRoute(route: string, data: FlightData): string {
  const end = (airport?: string, runway?: string) =>
    airport ? airport + (runway ? `/${runway}` : '') : '';
  let points = route.toUpperCase().split(/\s+/).filter(Boolean);
  if (AIRPORT_END.test(points[0])) points = points.slice(1);
  if (AIRPORT_END.test(points.at(-1)!)) points = points.slice(0, -1);
  while (points[0] === 'DCT') points.shift();
  while (points.at(-1) === 'DCT') points.pop();
  return [
    end(data.origin, data.departureRunway),
    ...(points.length ? points : ['DCT']),
    end(data.destination, data.arrivalRunway),
  ]
    .filter(Boolean)
    .join(' ');
}
