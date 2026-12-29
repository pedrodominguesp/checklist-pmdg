// Task 6.2: asking the services, the window and the drawings (MT-01 to MT-05, MT-16 to MT-24).
import { renderApp, AppPage } from '../../testing/app-page';

const two = (n: number) => String(n).padStart(2, '0');
const observed = new Date(Date.now() - 600_000);
const TIME = `${two(observed.getUTCDate())}${two(observed.getUTCHours())}${two(observed.getUTCMinutes())}Z`;
const METAR: Record<string, string> = {
  SBSP: `SBSP ${TIME} 14010KT 8000 BKN007 FEW040TCU 24/21 Q1019`,
  SBRJ: `SBRJ ${TIME} 17012G22KT 9999 SCT009 BKN050 27/22 Q1015`,
  SBGR: `SBGR ${TIME} 09005KT CAVOK 22/15 Q1020`,
};
const taf = (icao: string) => `${icao} 010000Z 0100/0206 14008KT 9999 BKN013=`;

const window_ = (page: AppPage) => page.text('app-weather-window po-modal');

/** Answers what is pending of one airport. */
async function answer(page: AppPage, icao: string): Promise<void> {
  for (const request of page.http.match((r) => r.url.endsWith(icao))) {
    const url = request.request.url;
    request.flush(!METAR[icao] ? '' : url.includes('taf.txt') ? taf(icao) : METAR[icao]);
  }
  await page.settle();
}

async function opened(data = {}, phase = 0) {
  const page = await renderApp({ saved: { data, phase } });
  await page.press('m');
  return page;
}

async function search(page: AppPage, typed: string): Promise<void> {
  await page.type('app-weather-window .search input', typed);
  await page.click(page.button('Buscar'));
}

const flight = { origin: 'SBSP', destination: 'SBRJ', alternate: 'SBGR' };
const tab = (page: AppPage, icao: string) =>
  page.button(page.texts('app-weather-window .tabs button').find((t) => t.endsWith(icao))!);

describe('METAR and TAF window', () => {
  it('asks the two sources and the forecast, and draws them (MT-01, MT-02)', async () => {
    const page = await opened(flight);
    expect(page.http.match(() => true).map((r) => r.request.url)).toEqual([
      'https://metar.vatsim.net/metar.php?id=SBSP',
      'https://api.met.no/weatherapi/tafmetar/1.0/metar.txt?icao=SBSP',
      'https://api.met.no/weatherapi/tafmetar/1.0/taf.txt?icao=SBSP',
    ]);
  });

  it('shows the report, the drawings, the forecast and the history', async () => {
    const page = await opened(flight);
    expect(window_(page)).toContain('Buscando SBSP…');

    await answer(page, 'SBSP');

    for (const expected of ['140° 10 kt', '8 km', '700 ft', '1019 hPa', 'Últimas horas', 'TAF']) {
      expect(window_(page)).toContain(expected);
    }
    expect(page.texts('app-weather-window .tabs button')).toEqual([
      'Origem SBSP',
      'Destino SBRJ',
      'Alternativa SBGR',
    ]);
    expect(page.one('app-compass svg').getAttribute('aria-label')).toBe('Vento 140° 10 kt');
    expect(page.one('app-clouds svg').getAttribute('aria-label')).toContain('Nuvens: ');
    expect(page.all('app-weather-window po-table tbody tr')).toHaveLength(1);
  });

  it('opens the arrival from the cruise on, and hints without airports (MT-03)', async () => {
    const cruising = await opened(flight, 8);
    expect(cruising.http.match((r) => r.url.endsWith('SBRJ'))).toHaveLength(3);

    const empty = await opened();
    expect(window_(empty)).toContain('Os aeroportos do voo aparecem aqui');
    empty.http.expectNone(() => true);
  });

  it.each([
    ['QNH', 'SBSP', 'Usar QNH na saída', { originQnh: '1019' }],
    [
      'QNH and wind',
      'SBRJ',
      'Usar QNH e vento na chegada',
      { destinationQnh: '1015', windDirection: '170', windSpeed: '12' },
    ],
  ])('takes the %s of %s only when asked (MT-16 to MT-18)', async (_, icao, label, taken) => {
    const page = await opened(flight);
    await answer(page, 'SBSP');
    if (icao !== 'SBSP') {
      await page.click(tab(page, icao));
      await answer(page, icao);
    }
    expect(page.saved()?.data).toEqual(flight);

    await page.click(page.button(label));

    expect(page.saved().data).toEqual({ ...flight, ...taken });
    expect(window_(page)).toContain('Pronto. Os valores já aparecem nos itens do checklist.');
  });

  it('can undo what was taken (MT-20)', async () => {
    const page = await opened(flight);
    await answer(page, 'SBSP');
    await page.click(page.button('Usar QNH na saída'));

    await page.press('Escape');
    await page.click(page.button('Desfazer'));

    expect(page.saved().data).toEqual(flight);
  });

  it('offers nothing to take from the alternate (MT-19)', async () => {
    const page = await opened(flight);
    await answer(page, 'SBSP');
    await page.click(tab(page, 'SBGR'));
    await answer(page, 'SBGR');

    expect(page.root.querySelector('app-weather-window .use')).toBeNull();
  });

  it('refuses a code that is not ICAO, without asking (MT-04, MT-24)', async () => {
    const page = await opened();

    await search(page, '12');

    expect(window_(page)).toContain('Digite o código ICAO, de 4 letras. Ex.: SBGR.');
    page.http.expectNone(() => true);
  });

  it('ignores the late answer of another airport (MT-05)', async () => {
    const page = await opened(flight);
    await page.click(tab(page, 'SBRJ'));
    await answer(page, 'SBRJ');
    await answer(page, 'SBSP');

    expect(window_(page)).toContain(METAR['SBRJ']);
    expect(window_(page)).not.toContain(METAR['SBSP']);
  });

  it('says when there is no METAR and when there is no answer (MT-22, MT-23)', async () => {
    const page = await opened();
    await search(page, 'zzzz');
    await answer(page, 'ZZZZ');
    expect(window_(page)).toContain('Nenhum METAR para ZZZZ.');

    await search(page, 'SBSP');
    for (const request of page.http.match(() => true)) request.error(new ProgressEvent('error'));
    await page.settle();
    expect(window_(page)).toContain('Sem resposta dos serviços de meteorologia.');
  });

  it('asks again with "Atualizar"', async () => {
    const page = await opened(flight);
    await answer(page, 'SBSP');

    await page.click(page.button('Atualizar'));

    expect(window_(page)).toContain('Atualizando…');
    await answer(page, 'SBSP');
    expect(window_(page)).not.toContain('Atualizando…');
  });
});
