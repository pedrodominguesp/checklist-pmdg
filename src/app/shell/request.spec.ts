// SB-20 and MT-21: a service that does not answer is given up after 20 seconds.
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { SimBriefClient } from '../simbrief/simbrief-client';
import { WeatherClient } from '../weather/weather-client';

describe('outside requests', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => vi.useRealTimers());

  it.each([
    ['SimBrief (SB-20)', () => TestBed.inject(SimBriefClient).lastPlan('teste')],
    ['the METAR (MT-21)', () => TestBed.inject(WeatherClient).currentMetar('SBSP')],
  ])('gives up %s after 20 seconds', async (_, ask) => {
    let outcome = 'waiting';
    ask().then(
      () => (outcome = 'answered'),
      () => (outcome = 'given up'),
    );

    await vi.advanceTimersByTimeAsync(19_999);
    expect(outcome).toBe('waiting');
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toBe('given up');
  });
});
