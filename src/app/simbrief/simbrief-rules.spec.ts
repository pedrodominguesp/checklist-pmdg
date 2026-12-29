import { FlightData, FlightState, INITIAL_STATE, WeightUnit } from '../flight/flight-state';
import { snapshot, restore } from '../flight/history';
import { HTML_FIELD_KEYS, toHtmlFields } from '../../testing/html-keys';
import { fictitiousPlan } from '../../testing/plan';
import { loadReference } from '../../testing/reference-html';

import { applyPlan, leftovers, summarize } from './plan-rules';
import { readPlan } from './read-plan';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Variation = [string, (plan: any) => void];

const VARIATIONS: Variation[] = [
  ['as it is', () => undefined],
  ['in pounds', (p) => (p.params.units = 'lbs')],
  ['of an A320', (p) => (p.aircraft.icaocode = 'A320')],
  ['with the other key of the type', (p) => (p.aircraft = { icao_code: 'B738' })],
  ['without aircraft', (p) => delete p.aircraft],
  [
    'on a wet runway',
    (p) => {
      p.tlr.landing.conditions.surface_condition = 'wet';
      p.tlr.landing.distance_wet = { flap_setting: 'CONF 30', speeds_vref: '150' };
    },
  ],
  [
    'with flaps that do not exist',
    (p) => {
      p.tlr.takeoff.runway[0].flap_setting = '40';
      p.tlr.landing.distance_dry.flap_setting = '5';
    },
  ],
  ['below 18.000 feet', (p) => (p.general.initial_altitude = '17000')],
  [
    'with empty fields as objects',
    (p) => {
      p.general.sid_ident = {};
      p.atc.callsign = [];
      p.weights.est_zfw = {};
      p.destination.metar = {};
    },
  ],
  ['without origin', (p) => delete p.origin],
  [
    'with a list of alternates and runways as one object',
    (p) => {
      p.alternate = [{ icao_code: 'SBKP' }, { icao_code: 'SBGL' }];
      p.tlr.takeoff.runway = p.tlr.takeoff.runway[0];
      p.navlog = { fix: p.navlog[0] };
    },
  ],
  ['with ILS on the landing runway', (p) => (p.tlr.landing.runway[0].ils_frequency = '109.30')],
  [
    'with variable arrival wind',
    (p) => {
      p.destination.metar = 'SBRJ 151200Z VRB02KT 9999 27/22 A2992';
    },
  ],
  ['with only reserve fuel', (p) => delete p.fuel.alternate_burn],
  [
    'with almost nothing',
    (p) => {
      for (const key of Object.keys(p)) if (key !== 'fetch') delete p[key];
    },
  ],
];

const TYPED: [string, FlightData, WeightUnit][] = [
  ['nothing typed', {}, 'kg'],
  ['the same route', { origin: 'SBSP', destination: 'SBRJ', squawk: '4521', zfw: '1' }, 'kg'],
  ['another route', { origin: 'SBGR', squawk: '4521', trim: '5', zfw: '2', sid: 'A' }, 'kg'],
  [
    'another unit',
    { minimums: 'DA 300', landingWeight: '62000', fuel: '9', taxiWeight: '5' },
    'lb',
  ],
];

const reference = loadReference();
const htmlReadPlan = (plan: unknown) => reference.get<(o: unknown) => any>('readPlan')(plan);
const names = (keys: string[]) => keys.map((key) => HTML_FIELD_KEYS[key]);

function plain(html: any) {
  return {
    data: Object.entries(html.fd).map(([key, value]) => [HTML_FIELD_KEYS[key], value]),
    isExpectedType: html.is738,
    type: html.type,
    unit: html.unit,
    generatedAt: html.made,
    captain: html.cpt,
    registration: html.reg,
    aircraftName: html.name,
    scheduledOff: html.off,
    extras: { runways: html.sb.rw, eta: html.sb.eta },
  };
}

function htmlCard(plan: unknown, data: FlightData, unit: WeightUnit) {
  Object.assign(reference.get('S'), { fd: toHtmlFields(data), unit });
  reference.get<(p: unknown) => void>('(p)=>{plan=readPlan(p);drawPlan()}')(plan);
  return reference.document.querySelector('#sbCard')!;
}

describe('SimBrief plan, compared with the HTML', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-16T09:00:00Z') }));
  afterEach(() => vi.useRealTimers());

  it.each(VARIATIONS)('reads the plan %s', (_, change) => {
    const plan = fictitiousPlan();
    change(plan);
    const app = readPlan(plan);

    expect({ ...app, data: Object.entries(app.data) }).toEqual(plain(htmlReadPlan(plan)));
  });

  it.each(VARIATIONS)('shows and imports the same for the plan %s', (_, change) => {
    for (const [label, data, unit] of TYPED) {
      const plan = fictitiousPlan();
      change(plan);
      const app = readPlan(plan);
      const state: FlightState = { ...INITIAL_STATE, data, unit };
      const summary = summarize(app, state);
      const card = htmlCard(plan, data, unit);
      const texts = [...card.querySelectorAll('.msgs p')].map((p) => p.textContent);

      expect(card.querySelector('.rt')!.textContent, label).toBe(summary.route);
      expect(
        [...card.querySelectorAll('tr')].map((tr) => [...tr.cells].map((td) => td.textContent)),
      ).toEqual(summary.rows.map((row) => [...row]));
      expect(card.querySelector('.route')?.textContent ?? '').toBe(summary.fullRoute);
      expect(texts).toEqual(
        [
          summary.wrongType &&
            `Este plano é de ${summary.wrongType}, não de um 737-800. As velocidades não serão importadas.`,
          summary.age && `Plano gerado ${summary.age}. Confira se é mesmo o de hoje.`,
          summary.replaced.length &&
            `Vai trocar: ${summary.replaced.map((c) => `${c.name} (${c.before} por ${c.after})`).join(', ')}.`,
          summary.erased.length &&
            `A rota mudou. Vai apagar do voo anterior: ${summary.erased.map((c) => `${c.name} (${c.before})`).join(', ')}.`,
        ].filter(Boolean),
      );
      expect(card.querySelector('.plan > p:last-of-type')!.textContent).toBe(
        `Para preencher à mão depois: ${summary.toFill.join(', ') || 'nada'}.`,
      );

      expect(leftovers(app, data)).toEqual(names(reference.get('leftovers()')));
      reference.get('usePlan()');
      const html = reference.get('S');
      const next = applyPlan(state, app);
      expect(Object.entries(toHtmlFields(next.data)), label).toEqual(Object.entries(html.fd));
      expect([next.unit, next.plan]).toEqual([
        html.unit,
        { runways: html.sb.rw, eta: html.sb.eta },
      ]);
    }
  });
});

describe('SimBrief rules', () => {
  const plan = () => readPlan(fictitiousPlan());
  const typed = (data: FlightData, unit: WeightUnit = 'kg'): FlightState => ({
    ...INITIAL_STATE,
    data,
    unit,
  });

  it('brings only what the plan has (SB-05)', () => {
    expect(plan().data.ilsFrequency).toBeUndefined();
    expect(applyPlan(typed({ ilsFrequency: '109.30' }), plan()).data.ilsFrequency).toBe('109.30');
  });

  it('keeps typed values only for the same route (SB-06)', () => {
    expect(applyPlan(typed({ squawk: '4521' }), plan()).data.squawk).toBe('4521');
    expect(
      applyPlan(typed({ squawk: '4521', origin: 'SBGR' }), plan()).data.squawk,
    ).toBeUndefined();
  });

  it('takes the unit of the plan, dropping typed weights it does not bring (SB-07)', () => {
    const state = applyPlan(typed({ reserves: '1', takeoffWeight: '2' }, 'lb'), {
      ...plan(),
      data: { takeoffWeight: '65000' },
    });

    expect(state.unit).toBe('kg');
    expect(state.data).toEqual({ takeoffWeight: '65000' });
  });

  it('does not import speeds or flaps of another airplane (SB-08)', () => {
    const other = fictitiousPlan();
    other.aircraft.icaocode = 'A320';
    const read = readPlan(other);

    expect(summarize(read, INITIAL_STATE).wrongType).toBe('A320');
    for (const key of ['v1', 'vr', 'v2', 'vref', 'takeoffFlaps', 'landingFlaps'] as const) {
      expect(read.data[key]).toBeUndefined();
    }
  });

  it('takes speeds from the runway and VREF from its condition (SB-09)', () => {
    expect(plan().data).toMatchObject({ v1: '138', takeoffFlaps: '5', vref: '135' });
    const wet = fictitiousPlan();
    wet.tlr.landing.conditions.surface_condition = 'wet';
    wet.tlr.landing.distance_wet = { speeds_vref: '141' };
    expect(readPlan(wet).data.vref).toBe('141');
  });

  it('warns about a plan older than 12 hours without refusing it (SB-10)', () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-16T01:00:00Z') });
    expect(summarize(plan(), INITIAL_STATE).age).toBe('há 13 h');
    vi.setSystemTime(new Date('2026-01-15T23:00:00Z'));
    expect(summarize(plan(), INITIAL_STATE).age).toBe('');
    vi.useRealTimers();
  });

  it('adds alternate and final reserve, FL from 18.000 feet, METAR values (SB-11 to SB-13)', () => {
    expect(plan().data).toMatchObject({
      reserves: '2239',
      cruiseAltitude: 'FL360',
      originQnh: '1019',
      destinationQnh: '1015',
      windDirection: '170',
      windSpeed: '12',
    });
  });

  it('can be undone, data, unit and plan included (SB-14)', () => {
    const before = typed({ squawk: '4521', origin: 'SBGR' }, 'lb');
    const entry = snapshot(before, ['data', 'plan', 'unit']);

    expect(restore(applyPlan(before, plan()), entry)).toEqual(before);
  });
});
