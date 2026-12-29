// Parity with the HTML and the rules of the domain carrier of the flight data.
import { FieldKey } from '../aircraft/models';
import { FlightData, FlightState, INITIAL_STATE, WeightUnit } from '../flight/flight-state';
import { toHtmlFields } from '../../testing/html-keys';
import { loadReference } from '../../testing/reference-html';

import { checks, dataButtonLabel, limitWarnings, Warning } from './checks';
import { changeUnit, editField, updateRouteEnds } from './edit';
import { fullRoute } from './route';
import { inThousands, weight } from './weights';
import { landingWind } from './wind';

const reference = loadReference();

function htmlSet(data: FlightData, unit: WeightUnit): void {
  Object.assign(reference.get('S'), { fd: toHtmlFields(data), unit });
}

const asHtml = (warnings: Warning[]) =>
  warnings.map((w) => [w.level === 'limit' ? 'r' : 'a', w.text]);

const state = (data: FlightData, unit: WeightUnit = 'kg'): FlightState => ({
  ...INITIAL_STATE,
  data,
  unit,
});

const texts = (data: FlightData, unit: WeightUnit = 'kg') =>
  checks(data, unit).map((w) => `${w.level}: ${w.text}`);

const VALUES: Partial<Record<FieldKey, readonly string[]>> = {
  v1: ['', '138', '150', 'x'],
  vr: ['', '141', '130'],
  v2: ['', '147', '120'],
  squawk: ['', '4521', '4589', '12', '7777'],
  cruiseWind: ['', '260°/054', '260/54', '400/5', '360º/1'],
  topOfClimbOat: ['', '-48', '+5', 'x', '100'],
  ilsFrequency: ['', '109.30', '108.10', '111.95', '120.00', 'abc'],
  zfw: ['', '58000', '62731', '62734', '62735', '140.000', 'abc'],
  landingWeight: ['', '62000', '66.400', '57000'],
  takeoffWeight: ['', '67500', '82.000', '79 015', '79018'],
  taxiWeight: ['', '67700', '175000', '1,000'],
  fuel: ['', '9500', 'abc'],
  reserves: ['', '2300', '2301', '2.350'],
  windDirection: ['', '230', '290', '020', 'abc'],
  windSpeed: ['', '12', '30', '45', '0'],
  ilsCourse: ['', '196', '000'],
  arrivalRunway: ['', '20L', '02', 'XX'],
};

function sample(seed: number): FlightData {
  const data: Partial<Record<FieldKey, string>> = {};
  for (const [key, values] of Object.entries(VALUES)) {
    seed = (seed * 48271) % 2147483647;
    const value = values[seed % values.length];
    if (value) data[key as FieldKey] = value;
  }
  return data;
}

describe('flight data, compared with the HTML', () => {
  it('gives the same warnings, wind and FMC weights in many combinations', () => {
    for (let seed = 1; seed <= 600; seed++) {
      for (const unit of ['kg', 'lb'] as const) {
        const data = sample(seed * 7919);
        htmlSet(data, unit);

        expect(asHtml(checks(data, unit)), `seed ${seed} ${unit}`).toEqual(
          reference.get('checks()'),
        );
        expect(landingWind(data)).toEqual(reference.get('wind()'));
        expect(inThousands(data, 'zfw')).toBe(reference.get("inK('zfw')"));
        expect(inThousands(data, 'reserves')).toBe(reference.get("inK('resv',true)"));
      }
    }
  });

  it('builds the same route', () => {
    const routes = [
      'SBSP/17R NIBRU UZ171 KEVUN SBRJ/20L',
      'dct nibru dct',
      'DCT DCT',
      '',
      'SBGR NIBRU',
      'NIBRU SBRJ',
      'SBSP/17R SBRJ',
    ];
    const ends: FlightData[] = [
      {},
      { origin: 'SBSP' },
      { origin: 'SBSP', departureRunway: '35L', destination: 'SBRJ', arrivalRunway: '02R' },
      { destination: 'SBRJ' },
      { departureRunway: '17R' },
    ];
    for (const route of routes) {
      for (const data of ends) {
        const html = reference.get<(r: string, fd: unknown) => string>('fullRoute');
        expect(fullRoute(route, data), `${route} ${JSON.stringify(data)}`).toBe(
          html(route, toHtmlFields(data)),
        );
      }
    }
  });
});

describe('flight data rules', () => {
  it('saves each value trimmed and removes an empty one (DV-01)', () => {
    const filled = editField(INITIAL_STATE, 'squawk', ' 4521 ');
    expect(filled.data).toEqual({ squawk: '4521' });
    expect(editField(filled, 'squawk', '  ').data).toEqual({});
  });

  it('converts the six weights when the unit changes (DV-02)', () => {
    const data = { takeoffWeight: '82.000', fuel: '9500', zfw: 'abc', squawk: '1000' };
    const pounds = changeUnit(state(data), 'lb');

    expect(pounds.data).toEqual({
      takeoffWeight: '180779',
      fuel: '20944',
      zfw: 'abc',
      squawk: '1000',
    });
    expect(changeUnit(pounds, 'kg').data.takeoffWeight).toBe('82000');
    expect(changeUnit(state(data), 'kg').data).toBe(data);
  });

  it('reads dot, comma and space as thousands separators (DV-03)', () => {
    for (const typed of ['82.000', '82,000', '82 000']) {
      expect(weight({ takeoffWeight: typed }, 'takeoffWeight')).toBe(82000);
    }
    expect(weight({ takeoffWeight: '82t' }, 'takeoffWeight')).toBeNaN();
  });

  it('shows ZFW and RESERVES in thousands, reserves rounded up (DV-04)', () => {
    expect(inThousands({ zfw: '58040' }, 'zfw')).toBe('ZFW 58.0');
    expect(inThousands({ reserves: '2301' }, 'reserves')).toBe('RESERVES 2.4');
  });

  it('updates the ends of the route when an airport or runway changes (DV-05)', () => {
    const data = {
      route: 'SBSP/17R NIBRU SBRJ/20L',
      origin: 'SBSP',
      destination: 'SBRJ',
      departureRunway: '35L',
      arrivalRunway: '20L',
    };

    expect(updateRouteEnds(state(data), 'departureRunway').data.route).toBe(
      'SBSP/35L NIBRU SBRJ/20L',
    );
    expect(updateRouteEnds(state(data), 'squawk').data.route).toBe(data.route);
    expect(updateRouteEnds(state({ ...data, route: '' }), 'origin').data.route).toBe('');
  });

  it('counts the warnings on the button (DV-06)', () => {
    expect([dataButtonLabel(0), dataButtonLabel(1), dataButtonLabel(2)]).toEqual([
      'Dados do voo',
      'Dados do voo (1 aviso)',
      'Dados do voo (2 avisos)',
    ]);
  });

  it.each([
    ['DV-07', { v1: '150', vr: '141' }, 'limit: Velocidades fora de ordem'],
    ['DV-07', { v1: '150', v2: '141' }, 'limit: Velocidades fora de ordem'],
    ['DV-08', { squawk: '4589' }, 'limit: Squawk inválido'],
    ['DV-09', { cruiseWind: '400/5' }, 'caution: Vento de cruzeiro'],
    ['DV-10', { topOfClimbOat: 'x' }, 'caution: T/C OAT'],
    ['DV-11', { ilsFrequency: '112.00' }, 'caution: Frequência de ILS'],
    ['DV-12', { takeoffWeight: 'abc' }, 'limit: Peso não reconhecido'],
    ['DV-13', { takeoffWeight: '79019' }, 'limit: Decolagem: 79.019 kg'],
    ['DV-14', { zfw: '60000', landingWeight: '50000' }, 'caution: Pesos fora de ordem'],
  ] as const)('warns about %s', (_, data, start) => {
    expect(texts(data)).toHaveLength(1);
    expect(texts(data)[0]).toContain(start);
  });

  it('accepts 3 units above the maximum and no limit for fuel (DV-12, DV-13)', () => {
    expect(texts({ takeoffWeight: '79018' })).toEqual([]);
    expect(texts({ fuel: 'abc', reserves: '999999' })).toEqual([]);
  });

  it.each([
    ['DV-15', '000', '26', 'limit: Vento de proa de 26 kt'],
    ['DV-16', '180', '11', 'caution: Vento de cauda de 11 kt'],
    ['DV-16', '180', '15', 'caution: Vento de cauda de 15 kt'],
    ['DV-17', '180', '16', 'limit: Vento de cauda de 16 kt'],
    ['DV-18', '090', '26', 'limit: Vento cruzado de 26 kt'],
  ])('warns about %s', (_, windDirection, windSpeed, start) => {
    const data = { windDirection, windSpeed, ilsCourse: '000' };
    expect(texts(data)).toHaveLength(1);
    expect(texts(data)[0]).toContain(start);
  });

  it('uses the ILS course or, without it, the runway number (DV-19)', () => {
    const wind = { windDirection: '230', windSpeed: '12', arrivalRunway: '20L' };

    expect(landingWind({ ...wind, ilsCourse: '196' })?.from).toBe('curso do ILS');
    expect(landingWind(wind)?.from).toBe('número da pista');
  });

  it('computes nothing without direction, speed or runway (DV-20)', () => {
    expect(landingWind({ windSpeed: '12', arrivalRunway: '20L' })).toBeNull();
    expect(landingWind({ windDirection: '230', arrivalRunway: '20L' })).toBeNull();
    expect(landingWind({ windDirection: '230', windSpeed: '12' })).toBeNull();
  });

  it('repeats only the weight and wind warnings on the limits window', () => {
    const data = { squawk: '9', takeoffWeight: '82000', cruiseWind: 'x' };

    expect(limitWarnings(data, 'kg').map((w) => w.text.slice(0, 7))).toEqual([
      'Vento d',
      'Decolag',
    ]);
  });
});
