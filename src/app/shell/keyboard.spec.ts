// Task 3.4: IF-07 to IF-16.
import { renderApp, AppPage } from '../../testing/app-page';
import { loadReference } from '../../testing/reference-html';

const title = (page: AppPage) => page.text('[data-phase-head] h2');
const done = (page: AppPage) => page.text('.identification p').split('· ')[1];
const open = (page: AppPage) =>
  page.root.querySelector('[role="dialog"]')?.getAttribute('aria-label');

describe('keyboard', () => {
  it.each([' ', 'Enter'])('marks with %j, without repeating while held (IF-07)', async (key) => {
    const page = await renderApp();

    await page.press(key);
    expect(done(page)).toBe('1 de 245 itens feitos');
    await page.press(key, { repeat: true });
    expect(done(page)).toBe('1 de 245 itens feitos');
  });

  it('moves among items and phases (IF-08, IF-09)', async () => {
    const page = await renderApp();
    const current = () => page.all('app-item-row .row').findIndex((r) => r.matches('.current'));

    await page.press('ArrowDown');
    await page.press('ArrowDown');
    await page.press('ArrowUp');
    expect(current()).toBe(1);

    await page.press('ArrowRight');
    expect(title(page)).toBe('Antes da partida');
    await page.press('ArrowLeft');
    expect(title(page)).toBe('Preparação da cabine');
  });

  it.each([
    ['d', 'Dados do voo'],
    ['m', 'METAR e TAF'],
    ['l', 'Limites'],
    ['h', 'PARKING BRAKE: SET'],
  ])('opens with %s the window %s (IF-10, IF-11)', async (key, window) => {
    const page = await renderApp();

    await page.press(key);
    expect(open(page)).toBe(window);
    // IF-12: nothing works with a window open.
    await page.press('ArrowRight');
    await page.press('g');
    expect(title(page)).toBe('Preparação da cabine');

    await page.press('Escape');
    expect(open(page)).toBeUndefined();
  });

  it('goes around, undoes and reaches the search (IF-10, IF-11)', async () => {
    const page = await renderApp();

    await page.press('g');
    expect(title(page)).toBe('Arremetida');
    await page.press('z');
    expect(title(page)).toBe('Preparação da cabine');
    await page.press('/');
    expect(document.activeElement).toBe(page.one('po-search input'));
  });

  it('ignores shortcuts with Ctrl, Alt or Cmd and inside a select (IF-12)', async () => {
    const page = await renderApp();

    await page.press('g', { ctrlKey: true });
    await page.press('g', { altKey: true });
    await page.press('g', { metaKey: true });
    await page.press('g', {}, page.one('app-phase-nav select'));
    expect(title(page)).toBe('Preparação da cabine');
  });

  it('keeps only G, D, M, L and / during a search, and only Esc in the field (IF-13)', async () => {
    const page = await renderApp();
    await page.type('po-search input', 'flaps');

    await page.press('g', {}, page.one('po-search input'));
    expect(title(page)).toBe('Resultado da busca');
    for (const key of ['ArrowRight', 'h', 'z', ' ']) await page.press(key);
    expect(title(page)).toBe('Resultado da busca');
    expect(open(page)).toBeUndefined();
    expect(done(page)).toBe('0 de 245 itens feitos');

    await page.press('Escape', {}, page.one('po-search input'));
    expect(title(page)).toBe('Preparação da cabine');
    expect(page.one<HTMLInputElement>('po-search input').value).toBe('');
  });
});

describe('windows', () => {
  it.each(['d', 'm', 'l', 'h'])('close with a click outside (IF-04), opened by %s', async (key) => {
    const page = await renderApp();
    await page.press(key);

    page.one('.po-modal-overlay').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await page.settle();

    expect(open(page)).toBeUndefined();
  });
});

describe('voice', () => {
  it('starts off and reads in English what the HTML reads (IF-14, IF-15)', async () => {
    const page = await renderApp({ speech: true });
    const html = loadReference();
    await page.press(' ');
    html.press(' ');
    expect(page.spoken).toEqual([]);

    await page.click(page.all('po-switch [role="switch"]')[1]);
    html.click('#voice');
    for (const key of [' ', 'ArrowRight', 'ArrowDown']) {
      await page.press(key);
      html.press(key);
    }

    expect(page.spoken).toEqual(html.spoken);
    expect(page.spoken[0].lang).toBe('en-US');
  });

  it('does not show the control without speech synthesis (IF-16)', async () => {
    const page = await renderApp();

    expect(page.texts('po-switch')).toEqual(['Dicas']);
  });
});
