import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

import { REQUEST_TIMEOUT } from '../shell/request';

/** The public API only gives the last plan generated on the account. */
@Service()
export class SimBriefClient {
  private readonly http = inject(HttpClient);

  /** The answer, also when it is an error that explains itself in JSON. Fails otherwise. */
  async lastPlan(alias: string): Promise<unknown> {
    const by = /^\d+$/.test(alias) ? 'userid' : 'username';
    const url = `https://www.simbrief.com/api/xml.fetcher.php?${by}=${encodeURIComponent(alias)}&json=v2`;
    let body: string;
    try {
      body = await firstValueFrom(
        this.http.get(url, { responseType: 'text' }).pipe(timeout(REQUEST_TIMEOUT)),
      );
    } catch (error) {
      if (!(error instanceof HttpErrorResponse && error.status)) throw error;
      body = String(error.error);
    }
    return JSON.parse(body);
  }
}
