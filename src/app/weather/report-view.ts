// What the weather window shows of the latest report.
import { FlightState } from '../flight/flight-state';
import { formatNumber } from '../flight-data/weights';

import { airports, runwaysOf } from './airports';
import { Metar, visibilityText, windText } from './metar';
import { components } from './reports';
import { ago, utc } from './time';
import { Weather } from './weather-session';

const CONDITION: Readonly<Record<string, string>> = {
  VFR: 'Condição visual',
  MVFR: 'Visual marginal',
  IFR: 'Instrumentos',
  LIFR: 'Instrumentos, muito baixo',
};

export interface Tile {
  readonly value: string;
  readonly label: string;
  readonly category?: string;
}

export interface RunwayRow {
  readonly id: string;
  readonly selected: boolean;
  readonly mostHeadwind: boolean;
  readonly head: string;
  readonly cross: string;
  readonly gust: string;
}

export function ceilingText(report: Metar): string {
  return report.ceiling === null ? 'Sem teto' : `${formatNumber(report.ceiling)} ft`;
}

function tiles(report: Metar): Tile[] {
  const wind = report.wind;
  return [
    {
      value: report.category || '?',
      label: CONDITION[report.category] ?? 'Sem dado',
      category: report.category,
    },
    {
      value: windText(wind),
      label: wind?.vary ? `Varia de ${wind.vary[0]}° a ${wind.vary[1]}°` : 'Vento',
    },
    { value: visibilityText(report), label: 'Visibilidade' },
    { value: ceilingText(report), label: 'Teto' },
    {
      value: report.temperature === null ? 'Sem dado' : `${report.temperature} °C`,
      label: report.dewPoint === null ? 'Temperatura' : `Orvalho ${report.dewPoint} °C`,
    },
    {
      value: report.qnh ? `${report.qnh}${report.inches ? ' inHg' : ' hPa'}` : 'Sem dado',
      label: report.inches ? `QNH · ${report.hectopascals} hPa` : 'QNH',
    },
  ];
}

export function reportView(state: FlightState, weather: Weather) {
  const report = weather.reports[0];
  if (!report) return null;
  const planRunways = runwaysOf(state, weather.icao);
  const known = planRunways.find((r) => r.id === weather.runway);
  const number = parseInt(weather.runway);
  // MT-12: the true course of the plan, or the runway number.
  const course = known?.course || (number >= 1 && number <= 36 ? number * 10 : 0);
  const wind = report.wind;
  const computable = !!wind && wind.direction !== null;
  const minutes = Math.round((Date.now() - report.observedAt!) / 6e4);
  const airport = airports(state).find((a) => a.icao === weather.icao);
  const list = planRunways.length ? planRunways : course ? [{ id: weather.runway, course }] : [];
  // MT-13
  const most =
    computable && planRunways.length > 1
      ? Math.max(...planRunways.map((r) => components(wind, r.course).head))
      : null;
  const rows: RunwayRow[] = computable
    ? list.map((runway) => {
        const c = components(wind, runway.course);
        return {
          id: runway.id,
          selected: runway.id === weather.runway,
          mostHeadwind: most !== null && c.head === most && !!wind.speed,
          head: `${c.head < 0 ? `cauda ${-c.head}` : c.head} kt`,
          cross: `${c.cross} kt${c.cross ? ` ${c.side}` : ''}`,
          gust: c.gustCross ? `${c.gustCross} kt na rajada` : '',
        };
      })
    : [];
  const useful = !!airport && airport.kind !== 'alternate' && !!report.qnh;
  return {
    report,
    old: minutes > 90, // MT-06
    observed: `Observado ${ago(report.observedAt!)} (${utc(report.observedAt!)})${
      minutes > 90 ? '. Está velho: confira o ATIS.' : ''
    }`,
    tiles: tiles(report),
    presentWeather: report.weather.length ? `Tempo presente: ${report.weather.join(', ')}.` : '',
    course,
    runways: planRunways.map((r) => r.id),
    hasTable: !!list.length && !!wind,
    rows,
    byNumber: computable && !!list.length && !planRunways.length,
    // MT-15
    variable:
      !!list.length && wind && !computable
        ? `Vento variável: considere até ${wind.gust || wind.speed} kt em qualquer direção.`
        : '',
    useLabel: !useful
      ? ''
      : airport.kind === 'origin'
        ? 'Usar QNH na saída'
        : `Usar QNH${computable ? ' e vento' : ''} na chegada`,
    arrival:
      airport?.kind === 'destination' && state.plan?.eta
        ? `Sua chegada prevista no plano: ${utc(state.plan.eta)}.`
        : '',
  };
}
