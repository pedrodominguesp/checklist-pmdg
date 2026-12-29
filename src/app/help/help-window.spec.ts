// Task 7.1: the help window (AJ-01 to AJ-09).
import { vi } from 'vitest';

import { renderApp, AppPage } from '../../testing/app-page';

const prompt = (page: AppPage) => page.one<HTMLTextAreaElement>('app-help-window textarea').value;
const doubt = 'app-help-window input';

async function helpOf(page: AppPage, item = 0) {
  await page.click(page.all('app-item-row .ask')[item]);
}

function clipboard(writeText: () => Promise<void>) {
  const written = vi.fn(writeText);
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: written },
  });
  return written;
}

describe('help window', () => {
  it('shows the item, its phase and the ready prompt (AJ-01)', async () => {
    const page = await renderApp();
    await helpOf(page);

    expect(page.one('[role="dialog"]').getAttribute('aria-label')).toBe('PARKING BRAKE: SET');
    expect(page.text('app-help-window po-modal')).toContain('Preparação da cabine');
    expect(prompt(page)).toContain('Item: PARKING BRAKE: SET');
  });

  it('adds the doubt, and forgets it for another item (AJ-02)', async () => {
    const page = await renderApp();
    await helpOf(page);
    await page.type(doubt, 'onde fica?');
    expect(prompt(page)).toContain('Minha dúvida: onde fica?');
    expect(page.saved().doubt).toBe('onde fica?');

    await page.press('Escape');
    await helpOf(page, 1);
    expect(page.one<HTMLInputElement>(doubt).value).toBe('');
  });

  it('copies the prompt and links to ChatGPT with it (AJ-07)', async () => {
    const written = clipboard(() => Promise.resolve());
    const page = await renderApp();
    await helpOf(page);
    const link = page.one<HTMLAnchorElement>('app-help-window a');

    expect(link.getAttribute('href')).toBe(
      `https://chatgpt.com/?q=${encodeURIComponent(prompt(page))}`,
    );
    expect(link.getAttribute('target')).toBe('_blank');
    await page.click(page.button('Copiar prompt'));

    expect(written).toHaveBeenCalledWith(prompt(page));
    expect(page.text('app-help-window')).toContain('Copiado. Cole no ChatGPT com Ctrl+V.');
  });

  it('selects the text and tells to use Ctrl+C when copying fails (AJ-08)', async () => {
    clipboard(() => Promise.reject(new Error('denied')));
    document.execCommand = () => false;
    const page = await renderApp();
    await helpOf(page);

    await page.click(page.button('Copiar prompt'));

    const area = page.one<HTMLTextAreaElement>('app-help-window textarea');
    expect(area.selectionEnd - area.selectionStart).toBe(area.value.length);
    expect(page.text('app-help-window')).toContain('use Ctrl+C.');
  });

  it('sends nothing by itself and leaves the captain name out (AJ-09)', async () => {
    const written = clipboard(() => Promise.resolve());
    const page = await renderApp();
    await helpOf(page);

    page.http.expectNone(() => true);
    expect(written).not.toHaveBeenCalled();
    expect(prompt(page)).not.toContain('Comandante');
  });
});
