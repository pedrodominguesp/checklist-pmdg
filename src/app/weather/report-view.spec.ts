// Task 6.1: MT-06, MT-13 and MT-15, which depend on the screen values.
import { INITIAL_STATE, FlightState } from '../flight/flight-state';

import { parseMetar } from './metar';
import { reportView } from './report-view';
import { Weather } from './weather-session';

const state: FlightState = {
  ...INITIAL_STATE,
  data: { destination: 'SBRJ' },
  plan: {
    runways: {
      SBRJ: [
        { id: '02R', course: 20 },
        { id: '20L', course: 200 },
      ],
    },
    eta: null,
  },
};

function view(raw: string, minutesOld = 10) {
  const report = { ...parseMetar(raw), observedAt: Date.now() - minutesOld * 60_000 };
  const weather: Weather = {
    icao: 'SBRJ',
    runway: '20L',
    reports: [report],
    taf: '',
    status: '',
  };
  return reportView(state, weather)!;
}

describe('weather report on the screen', () => {
  it('marks a report older than 90 minutes and points to the ATIS (MT-06)', () => {
    const raw = 'SBRJ 011200Z 20010KT 9999 27/22 Q1015';

    expect(view(raw, 90).old).toBe(false);
    expect(view(raw, 91).old).toBe(true);
    expect(view(raw, 91).observed).toContain('Está velho: confira o ATIS.');
  });

  it('points out the runway with more headwind, keeping the choice (MT-13)', () => {
    const rows = view('SBRJ 011200Z 02010KT 9999 27/22 Q1015').rows;

    expect(rows.map((r) => r.mostHeadwind)).toEqual([true, false]);
    expect(rows.map((r) => r.selected)).toEqual([false, true]);
  });

  it('uses the true course of the plan, else the runway number with a notice (MT-12)', () => {
    const raw = 'SBRJ 011200Z 05010KT 9999 27/22 Q1015';
    expect(view(raw).course).toBe(200);
    expect(view(raw).byNumber).toBe(false);

    const report = { ...parseMetar(raw), observedAt: Date.now() };
    const byNumber = reportView(
      { ...state, plan: null },
      { icao: 'SBRJ', runway: '20L', reports: [report], taf: '', status: '' },
    )!;
    expect(byNumber.course).toBe(200);
    expect(byNumber.byNumber).toBe(true);
  });

  it('does not compute a variable wind (MT-15)', () => {
    const variable = view('SBRJ 011200Z VRB04G18KT 9999 27/22 Q1015');

    expect(variable.rows).toEqual([]);
    expect(variable.variable).toBe('Vento variável: considere até 18 kt em qualquer direção.');
  });
});
