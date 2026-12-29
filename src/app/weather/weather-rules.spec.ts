import { FlightState, INITIAL_STATE } from '../flight/flight-state';
import { toHtmlFields } from '../../testing/html-keys';
import { loadReference } from '../../testing/reference-html';

import { airports, airportToOpen } from './airports';
import { cloudText, Metar, parseMetar, visibilityText, windText } from './metar';
import { components, mergeReports, reportLines, useReport } from './reports';
import { parseTaf } from './taf';
import { ago, utc } from './time';

/* eslint-disable @typescript-eslint/no-explicit-any */
const METARS = [
  'SBSP 151200Z 14010KT 8000 BKN007 FEW040TCU 24/21 Q1019',
  'SBRJ 151200Z 17012G22KT 9999 SCT009 BKN050 27/22 Q1015=',
  'KJFK 151151Z 02020G34KT 1 1/2SM -RA BKN015 OVC043 08/M07 A2939 RMK AO2',
  'SBGR 151200Z 00000KT CAVOK M02/M05 Q1030 NOSIG',
  'EGLL 151220Z VRB02KT 0400 FG VV001 02/02 Q1025',
  'UUEE 151200Z 36005MPS 4000 -SHSN SCT020CB M10/M12 Q0998 R06L/290050 TEMPO 1500 SN',
  'EDDF 151200Z 25015KMH 220V280 9999 NSC 10/ Q1013',
  'LFPG 151200Z P49G60KT 6000 TSRA +SHRA VCSH BCFG BKN///CB 18/17 Q1005',
  'KLAX 151153Z 25008KT P6SM FEW015 SKC 18/12 A3001',
  'KBOS 151153Z 05015G25KT M1/4SM +FZDZ BR OVC002 A2950',
  'KSFO 151156Z 29010KT 3/4SM HZ SCT010 BKN025 OVC100 16/12 A2992 A3000',
  'PANC 312353Z 01004KT 10SM MIFG DRSN BLDU FC SQ PO DS SS UP VA //// ///// Q////',
  'SBKP 010000Z 09008KT 9000 BKN035',
  'SBCT 151200Z 09008KT 5000 SCT005 BKN030',
  'SBFL 151200Z 09008KT CAVOK 9999 SHRAGS TS DZSN -',
  'XXXX',
  '',
];

const TAFS = [
  'TAF SBSP 010000Z 0100/0206 14008KT 9999 BKN013 TEMPO 0118/0122 32013KT 6000 TSRA FEW040CB PROB30 TEMPO 0123/0124 3000 BR=',
  'TAF KJFK 151130Z 1512/1618 02015KT P6SM SCT030 FM152000 05018G28KT 3SM -RA BKN015 BECMG 1600/1602 VRB03KT PROB40 1606/1610 1/2SM FG VV002',
  'TAF EGLL 151100Z 1512/1618 CAVOK BECMG 1520/1523 NSC TX14/1514Z',
  'TAF AMD SBRJ 151500Z 1515/1612 17010KT 8000 RMK NXT',
  '',
];

const reference = loadReference();
const htmlMetar = (raw: string) => reference.get<(r: string) => any>('metar')(raw);

function fromHtml(r: any): Metar {
  const report: any = {
    raw: r.raw,
    wind: r.wind && { direction: r.wind.dir, speed: r.wind.spd, gust: r.wind.gust },
    visibility: r.vis,
    clouds: r.clouds.map((c: any) => ({ cover: c.c, feet: c.ft, type: c.k })),
    weather: r.wx,
    temperature: r.temp,
    dewPoint: r.dew,
    qnh: r.qnh,
    hectopascals: r.hpa,
    ceiling: r.ceil,
    category: r.cat,
  };
  if (r.wind?.vary) report.wind.vary = r.wind.vary;
  for (const [html, app] of [
    ['sm', 'statuteMiles'],
    ['inch', 'inches'],
    ['cavok', 'cavok'],
    ['clear', 'clear'],
    ['time', 'observedAt'],
  ]) {
    if (r[html] !== undefined) report[app] = r[html];
  }
  return report;
}

describe('METAR and TAF, compared with the HTML', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-15T13:00:00Z') }));
  afterEach(() => vi.useRealTimers());

  it.each(METARS)('reads "%s"', (raw) => {
    const app = parseMetar(raw);
    const html = htmlMetar(raw);

    expect(app).toEqual(fromHtml(html));
    expect(windText(app.wind)).toBe(reference.get<any>('windText')(html.wind));
    expect(visibilityText(app)).toBe(reference.get<any>('visText')(html));
    expect(app.clouds.map(cloudText)).toEqual(html.clouds.map(reference.get<any>('cloudText')));
    if (app.observedAt) {
      expect(ago(app.observedAt)).toBe(reference.get<any>('ago')(app.observedAt));
      expect(utc(app.observedAt)).toBe(reference.get<any>('utc')(app.observedAt));
    }
  });

  it.each(TAFS)('reads the forecast "%s"', (raw) => {
    expect(parseTaf(raw).map((g) => [g.when, g.said, g.original])).toEqual(
      reference
        .get<any>('taf')(raw)
        .map((g: any) => [g.when, g.said, g.g]),
    );
  });

  it('computes the same components of wind', () => {
    for (let direction = 0; direction <= 360; direction += 10) {
      for (const course of [7, 147, 196, 270, 350]) {
        const app = components({ direction, speed: 23, gust: 37 }, course);
        const html = reference.get<any>('parts')({ dir: direction, spd: 23, gust: 37 }, course);

        expect([app.head, app.cross, app.gustCross, app.side]).toEqual([
          html.h,
          html.c,
          html.g,
          html.side,
        ]);
      }
    }
  });
});

describe('weather rules', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-15T13:00:00Z') }));
  afterEach(() => vi.useRealTimers());

  const report = (rest: string) => parseMetar(`SBSP 151200Z ${rest}`);

  it('joins both sources without repeating a time, newest first (MT-01)', () => {
    const reports = mergeReports(
      ['SBSP 151200Z 14010KT'],
      ['SBSP 151100Z 1', 'SBSP 151200Z 09000KT', 'SBSP 151230Z 2'],
    );

    expect(reports.map((r) => r.raw)).toEqual([
      'SBSP 151230Z 2',
      'SBSP 151200Z 14010KT',
      'SBSP 151100Z 1',
    ]);
    expect(reportLines('SBSP 1=\nSBRJ 2=\n  SBSP 3 =\n', 'SBSP')).toEqual(['SBSP 1', 'SBSP 3']);
  });

  it('shows QNH in the unit of the station, with hPa for inches (MT-07)', () => {
    expect(report('Q1019').qnh).toBe('1019');
    const inches = report('A2939');
    expect([inches.qnh, inches.hectopascals, inches.inches]).toEqual(['29.39', 995, true]);
  });

  it.each([
    ['MT-08', '9999 OVC004', 'LIFR'],
    ['MT-08', '1/2SM', 'LIFR'],
    ['MT-09', '9999 BKN009', 'IFR'],
    ['MT-09', '2SM', 'IFR'],
    ['MT-10', '9999 BKN030', 'MVFR'],
    ['MT-10', '5SM', 'MVFR'],
    ['MT-11', '9999 BKN031', 'VFR'],
    ['MT-11', '6SM', 'VFR'],
    ['worse of the two', '2SM OVC100', 'IFR'],
    ['no visibility', 'OVC004', ''],
  ])('classifies the condition (%s): %s', (_, rest, category) => {
    expect(report(rest).category).toBe(category);
  });

  it('gives the side and the gust across the runway (MT-14)', () => {
    expect(components({ direction: 90, speed: 10, gust: 20 }, 0)).toEqual({
      head: 0,
      cross: 10,
      gustCross: 20,
      side: 'da direita',
    });
  });

  const flight = (data: FlightState['data'], phase = 0) => ({ ...INITIAL_STATE, data, phase });
  const route = { origin: 'sbsp', destination: 'SBRJ', alternate: 'SBGL' };

  it('opens the last airport seen, else by the phase (MT-03)', () => {
    expect(airportToOpen(flight(route, 0), '')).toBe('SBSP');
    expect(airportToOpen(flight(route, 8), '')).toBe('SBRJ');
    expect(airportToOpen(flight(route, 8), 'SBGL')).toBe('SBGL');
    expect(airportToOpen(flight(route, 0), 'KJFK')).toBe('SBSP');
    expect(airportToOpen(flight({}), 'KJFK')).toBe('KJFK');
    expect(airports(flight({ origin: 'GRU' }))).toEqual([]);
  });

  it('lists the same airports of the flight as the HTML', () => {
    const data = { ...route, departureRunway: '17R', arrivalRunway: '20L' };
    Object.assign(reference.get('S'), { fd: toHtmlFields(data) });

    expect(airports(flight(data)).map((a) => [a.icao, a.label, a.runway])).toEqual(
      reference.get<any[]>('places()').map((p) => [p.icao, p.l, p.rwy]),
    );
  });

  it('takes the QNH to the origin, QNH and mean wind to the destination (MT-17, MT-18)', () => {
    const wind = { windDirection: '100', windSpeed: '5' };
    const gusty = report('17012G22KT Q1015');

    expect(useReport(flight(wind), gusty, 'origin').data).toEqual({ ...wind, originQnh: '1015' });
    expect(useReport(flight(wind), gusty, 'destination').data).toEqual({
      destinationQnh: '1015',
      windDirection: '170',
      windSpeed: '12',
    });
    for (const rest of ['VRB02KT Q1015', 'Q1015']) {
      expect(useReport(flight(wind), report(rest), 'destination').data).toEqual({
        destinationQnh: '1015',
      });
    }
  });
});
