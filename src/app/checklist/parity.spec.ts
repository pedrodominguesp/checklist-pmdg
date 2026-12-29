// The same actions go to the HTML and to the rules of the app; both must end up the same.
import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE, LAST_PHASE } from '../aircraft/positions';
import { FlightData, FlightState, INITIAL_STATE, WeightUnit } from '../flight/flight-state';
import { pushHistory, restore, snapshot, ExtraKey } from '../flight/history';
import { fromHtmlFields, toHtmlFields } from '../../testing/html-keys';
import { loadReference, ReferencePage } from '../../testing/reference-html';

import { clearPhase, goAround, goToPhase, newFlight, secondApproach, toggleItem } from './actions';
import { chips } from './chips';
import { flightLog } from './flight-log';
import { firstOpenPhase, isComplete, targetItem } from './progress';
import { search } from './search';
import { counterText, lateNotice, mainButtonLabel, phaseStatus, searchStatus } from './view';

/** Deterministic pseudo-random numbers, so a failure can be repeated. */
function random(seed: number): () => number {
  return () => (seed = (seed * 48271) % 2147483647) / 2147483647;
}

const DATA: FlightData = {
  route: 'SBSP/17R NIBRU SBRJ/20L',
  cruiseWind: '260°/054',
  topOfClimbOat: '-48',
  origin: 'SBSP',
  destination: 'SBRJ',
  departureRunway: '17R',
  sid: 'UKBEV1A',
  squawk: '4521',
  originQnh: '1018',
  initialAltitude: '6000',
  cruiseAltitude: 'FL360',
  flightNumber: 'GLO1234',
  costIndex: '30',
  transitionAltitude: '7000',
  transitionLevel: 'FL080',
  comFrequencies: '118.10',
  takeoffFlaps: '5',
  trim: '5.2',
  v1: '138',
  vr: '141',
  v2: '147',
  destinationElevation: '11',
  descentAltitude: '9000',
  arrivalRunway: '20L',
  destinationQnh: '1015',
  windDirection: '230',
  windSpeed: '12',
  ilsFrequency: '109.30',
  ilsCourse: '196',
  minimums: 'DA 300',
  vref: '138',
  landingFlaps: '40',
  autobrake: '2',
  goAroundAltitude: '5000',
  fuel: '9.500',
  reserves: '2310',
  zfw: '58.040',
};

interface Pair {
  html: ReferencePage;
  state: FlightState;
  history: string[];
}

function htmlState(html: ReferencePage) {
  const s = html.get('S');
  return { phase: s.p, item: s.c, returnPhase: s.ret, done: s.done, data: s.fd };
}

function appState({ phase, item, returnPhase, done, data }: FlightState) {
  return { phase, item, returnPhase, done, data: toHtmlFields(data) };
}

/** Items marked at least once stay as empty objects in the HTML; they mean the same. */
function marks(done: FlightState['done']) {
  return Object.fromEntries(Object.entries(done).filter(([, m]) => Object.keys(m).length));
}

function expectSameState(pair: Pair, step: string): void {
  const a = htmlState(pair.html);
  const b = appState(pair.state);
  expect({ ...b, done: marks(b.done) }, step).toEqual({ ...a, done: marks(a.done) });
}

function expectSameScreen(pair: Pair, step: string): void {
  const { html, state } = pair;
  const text = (selector: string) => html.text(selector);
  const hidden = (selector: string) =>
    (html.document.querySelector(selector) as HTMLElement).hidden;

  expect(counterText(state), step).toBe(text('#total'));
  expect(phaseStatus(state), step).toBe(text('#status'));
  expect(mainButtonLabel(state), step).toBe(text('#go'));
  expect(lateNotice(state), step).toBe(hidden('#late') ? '' : text('#late'));
  expect(
    flightLog(state).map((e) => `${e.label} ${e.value}`),
    step,
  ).toEqual([...html.document.querySelectorAll('#log span')].map((s) => s.textContent));
  expect(
    PHASES[state.phase].items.map((item) => chips(item.fields, state)),
    step,
  ).toEqual(
    [...html.document.querySelectorAll('#list .row')].map((row) =>
      [...row.querySelectorAll('.chips i')].map((chip) => chip.textContent),
    ),
  );
}

function start(data: FlightData = {}, unit: WeightUnit = 'kg'): Pair {
  const html = loadReference();
  Object.assign(html.get('S'), { fd: toHtmlFields(data), unit });
  html.get('render()');
  return {
    html,
    state: { ...INITIAL_STATE, data: fromHtmlFields(toHtmlFields(data)), unit },
    history: [],
  };
}

describe('checklist, compared with the HTML', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-03-04T10:00:00Z') }));
  afterEach(() => vi.useRealTimers());

  it.each([
    [1, 'empty', {}],
    [2, 'filled', DATA],
    [3, 'filled, in pounds', DATA],
  ] as const)(
    'behaves the same along a long sequence of actions (seed %i, %s)',
    (seed, _, data) => {
      const next = random(seed);
      const pick = (n: number) => Math.floor(next() * n);
      const pair = start(data, seed === 3 ? 'lb' : 'kg');
      const remember = (extras: ExtraKey[] = []) => {
        pair.history = pushHistory(pair.history, snapshot(pair.state, extras));
      };

      const mark = (item: number) => {
        remember();
        pair.state = toggleItem(pair.state, item, Date.now());
        pair.html.get(`toggle(${item})`);
      };
      // The main button, as the app chooses its action.
      const main = () => {
        const state = pair.state;
        if (!isComplete(state, state.phase)) return mark(targetItem(state));
        if (state.phase === GO_AROUND_PHASE) {
          remember();
          pair.state = secondApproach(state);
        } else if (state.phase < LAST_PHASE) {
          pair.state = goToPhase(state, state.phase + 1);
        } else if (firstOpenPhase(state) >= 0) {
          pair.state = goToPhase(state, firstOpenPhase(state));
        } else {
          remember(['data', 'plan']);
          pair.state = newFlight(state);
        }
        pair.html.get('main()');
      };

      for (let step = 0; step < 900; step++) {
        vi.advanceTimersByTime(pick(200_000));
        const choice = pick(100);
        const label = `seed ${seed}, step ${step}, choice ${choice}, phase ${pair.state.phase}`;
        if (choice < 62) main();
        else if (choice < 74) mark(pick(PHASES[pair.state.phase].items.length));
        else if (choice < 80) {
          const phase = pick(PHASES.length);
          pair.state = goToPhase(pair.state, phase);
          pair.html.get(`goTo(${phase})`);
        } else if (choice < 82) {
          if (pair.state.phase !== GO_AROUND_PHASE) {
            remember();
            pair.state = goAround(pair.state);
          }
          pair.html.get('goAround()');
        } else if (choice < 84) {
          remember();
          pair.state = clearPhase(pair.state);
          pair.html.click('#clear');
          // The HTML hides the button on a phase with nothing marked, but the click still runs.
        } else if (choice < 85) {
          remember(['data', 'plan']);
          pair.state = newFlight(pair.state);
          pair.html.get('newFlight()');
        } else if (choice < 93) {
          const entry = pair.history.at(-1);
          if (entry) {
            pair.history = pair.history.slice(0, -1);
            pair.state = restore(pair.state, entry);
          }
          pair.html.get('undo()');
        } else {
          const target = PHASES[pair.state.phase].items.length - 1;
          pair.state = goToPhase(pair.state, pair.state.phase, target);
          pair.html.get(`goTo(${pair.state.phase},${target})`);
        }
        expectSameState(pair, label);
        if (step % 7 === 0) expectSameScreen(pair, label);
      }
    },
    // Long on purpose: the screen tests run beside it.
    60_000,
  );

  it('gets to the end of a whole flight and starts a new one (CK-06)', () => {
    const pair = start();
    for (let n = 0; n < 500 && !mainButtonLabel(pair.state).startsWith('Voo completo'); n++) {
      const state = pair.state;
      pair.state = isComplete(state, state.phase)
        ? goToPhase(state, state.phase + 1)
        : toggleItem(state, targetItem(state), Date.now());
      pair.html.get('main()');
      vi.advanceTimersByTime(30_000);
      expectSameState(pair, `step ${n}`);
    }

    expect(counterText(pair.state)).toBe('245 de 245 itens feitos');
    expectSameScreen(pair, 'complete flight');
  });

  it.each(['combustivel', 'FLAPS', 'gear', 'ALTÍTUDE', ' v2 ', 'xyzzy', '15', 'tcas'])(
    'finds the same items searching "%s" (CK-14)',
    (query) => {
      const html = loadReference();
      html.type('#q', query);
      const hits = search(query);

      expect(hits).toEqual(
        [...html.document.querySelectorAll<HTMLElement>('#list .row')].map((row) => ({
          phase: Number(row.dataset['p']),
          item: Number(row.dataset['i']),
        })),
      );
      expect(searchStatus(hits.length)).toBe(html.text('#status'));
    },
  );
});
