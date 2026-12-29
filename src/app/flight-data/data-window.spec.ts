// Task 4.2: the windows "Dados do voo" and "Limites".
import { renderApp, AppPage } from '../../testing/app-page';

const field = (key: string) => `[data-field="${key}"] :is(input, textarea, select)`;
const value = (page: AppPage, key: string) => page.one<HTMLInputElement>(field(key)).value;
const warnings = (page: AppPage) =>
  page
    .all('app-data-window app-message')
    .filter((e) => !e.closest('app-simbrief-panel'))
    .map((e) => e.textContent!.trim());

describe('"Dados do voo"', () => {
  it('saves what is typed and shows it on the item', async () => {
    const page = await renderApp();
    await page.press('d');

    await page.type(field('squawk'), ' 4521 ');
    expect(page.saved().data.squawk).toBe('4521');
    // What was typed stays in the field.
    expect(value(page, 'squawk')).toBe(' 4521 ');

    await page.type(field('squawk'), '');
    expect(page.saved().data.squawk).toBeUndefined();
  });

  it('converts the weights when the unit changes (DV-04)', async () => {
    const page = await renderApp();
    await page.press('d');
    await page.type(field('takeoffWeight'), '82.000');

    await page.choose('app-data-window po-select select', 'lb');
    expect(value(page, 'takeoffWeight')).toBe('180779');
    expect(page.saved().unit).toBe('lb');
  });

  it('keeps the ends of the route up to date (DV-18)', async () => {
    const page = await renderApp();
    await page.press('d');
    await page.type(field('origin'), 'SBSP');
    await page.type(field('destination'), 'SBRJ');
    await page.type(field('route'), 'NIBRU UZ171');

    await page.type(field('departureRunway'), '17R');
    expect(value(page, 'route')).toBe('SBSP/17R NIBRU UZ171 SBRJ');
  });

  it('counts the warnings in the header and lists those of limits', async () => {
    const page = await renderApp();
    await page.press('d');
    await page.type(field('squawk'), '4589');
    await page.type(field('takeoffWeight'), '82000');

    expect(warnings(page)).toHaveLength(2);
    expect(page.text('app-header')).toContain('Dados do voo (2 avisos)');

    await page.click(page.button('Pronto'));
    expect(page.root.querySelector('[role="dialog"]')).toBeNull();

    await page.press('l');
    expect(page.texts('app-limits-window app-message')[0]).toContain('passa do limite');
    expect(page.text('app-limits-window')).not.toContain('Squawk');
  });

  it('offers the options of a field with "Escolher" first', async () => {
    const page = await renderApp();
    await page.press('d');
    const select = page.one<HTMLSelectElement>(field('takeoffFlaps'));
    const labels = [...select.options].filter((o) => !o.hidden).map((o) => o.text.trim());

    expect(labels).toEqual(['Escolher', '1', '5', '10', '15', '25']);
    await page.choose(field('takeoffFlaps'), '5');
    expect(page.saved().data.takeoffFlaps).toBe('5');
    await page.choose(field('takeoffFlaps'), 'Escolher');
    expect(page.saved().data.takeoffFlaps).toBeUndefined();
  });
});

describe('"Limites"', () => {
  it('shows weights, autoland, wind and flaps', async () => {
    const page = await renderApp();
    await page.press('l');
    const shown = page.text('app-limits-window');

    for (const expected of ['79,242', '79,015', '66,360', '62,731', '174.7K', 'Autoland']) {
      expect(shown).toContain(expected);
    }
    expect(shown).toContain('Preencha pista e vento de chegada');
  });
});
