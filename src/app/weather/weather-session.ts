import { inject, Service, signal } from '@angular/core';

import { FlightStore } from '../flight/flight-store';

import { airports, airportToOpen, ICAO, runwaysOf } from './airports';
import { Metar } from './metar';
import { mergeReports, reportLines, useReport } from './reports';
import { WeatherClient } from './weather-client';

export interface Weather {
  readonly icao: string;
  readonly runway: string;
  readonly reports: readonly Metar[];
  readonly taf: string;
  /** `net`: no answer; `none`: no METAR; `invalid`: not an ICAO code. */
  readonly status: '' | 'loading' | 'net' | 'none' | 'invalid';
}

const EMPTY: Weather = { icao: '', runway: '', reports: [], taf: '', status: '' };

/** The weather window. The airport seen last is kept while the page is open (MT-03). */
@Service()
export class WeatherSession {
  private readonly store = inject(FlightStore);
  private readonly client = inject(WeatherClient);
  private readonly current = signal<Weather>(EMPTY);
  private requests = 0;

  readonly weather = this.current.asReadonly();
  /** Changes whenever the report is redrawn, to forget the confirmation of its use. */
  private readonly revision = signal(0);
  readonly drawn = this.revision.asReadonly();

  private set(change: Partial<Weather>): void {
    this.current.update((weather) => ({ ...weather, ...change }));
    this.revision.update((n) => n + 1);
  }

  /** Returns whether an airport could be chosen; otherwise the person types one. */
  open(): boolean {
    const icao = airportToOpen(this.store.state(), this.current().icao);
    if (icao) void this.load(icao);
    return !!icao;
  }

  async load(icao: string): Promise<void> {
    const request = ++this.requests;
    if (icao !== this.current().icao) {
      const state = this.store.state();
      this.set({
        icao,
        runway:
          airports(state).find((a) => a.icao === icao)?.runway ||
          runwaysOf(state, icao)[0]?.id ||
          '',
        reports: [],
        taf: '',
      });
    }
    this.set({ status: 'loading' });
    const [current, recent, forecast] = await Promise.allSettled([
      this.client.currentMetar(icao),
      this.client.recentMetars(icao),
      this.client.forecast(icao),
    ]);
    // MT-05: a late answer of another airport is ignored.
    if (request !== this.requests) return;
    const lines = (result: PromiseSettledResult<string>) =>
      result.status === 'fulfilled' ? reportLines(result.value, icao) : [];
    const reports = mergeReports(lines(current), lines(recent)); // MT-01 and MT-02
    const offline = current.status === 'rejected' && recent.status === 'rejected';
    this.set({
      reports,
      taf: lines(forecast).at(-1) ?? '',
      status: reports.length ? '' : offline ? 'net' : 'none',
    });
  }

  /** MT-04 and MT-24: returns whether the code was accepted. */
  search(typed: string): boolean {
    const icao = typed.trim().toUpperCase();
    if (!ICAO.test(icao)) {
      this.requests++;
      this.set({ icao: '', reports: [], status: 'invalid' });
      return false;
    }
    void this.load(icao);
    return true;
  }

  refresh(): void {
    const { icao } = this.current();
    if (icao) void this.load(icao);
  }

  setRunway(typed: string): void {
    this.set({ runway: typed.trim().toUpperCase() });
  }

  /** MT-16 to MT-20: only when asked, and it can be undone. */
  use(): void {
    const { icao, reports } = this.current();
    const airport = airports(this.store.state()).find((a) => a.icao === icao);
    if (!airport || airport.kind === 'alternate' || !reports[0]) return;
    this.store.remember(['data']);
    this.store.update((state) => useReport(state, reports[0], airport.kind));
  }
}
