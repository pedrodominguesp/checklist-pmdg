import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

import { REQUEST_TIMEOUT } from '../shell/request';

const VATSIM = 'https://metar.vatsim.net/metar.php?id=';
const MET_NORWAY = 'https://api.met.no/weatherapi/tafmetar/1.0/';

@Service()
export class WeatherClient {
  private readonly http = inject(HttpClient);

  currentMetar(icao: string): Promise<string> {
    return this.text(VATSIM + icao);
  }

  recentMetars(icao: string): Promise<string> {
    return this.text(`${MET_NORWAY}metar.txt?icao=${icao}`);
  }

  forecast(icao: string): Promise<string> {
    return this.text(`${MET_NORWAY}taf.txt?icao=${icao}`);
  }

  /** An answer with an error is empty text; no answer at all fails. */
  private async text(url: string): Promise<string> {
    try {
      return await firstValueFrom(
        this.http.get(url, { responseType: 'text' }).pipe(timeout(REQUEST_TIMEOUT)),
      );
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status) return '';
      throw error;
    }
  }
}
