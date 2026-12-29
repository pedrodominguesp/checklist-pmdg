// Task 5.2: asking SimBrief and confirming (SB-01 to SB-04 and SB-15 to SB-20).
import { TimeoutError } from 'rxjs';

import { renderApp, AppPage } from '../../testing/app-page';
import { fictitiousPlan } from '../../testing/plan';

const alias = 'app-simbrief-panel input';
const status = (page: AppPage) => page.text('app-simbrief-panel [role="status"]');
const field = (page: AppPage, key: string) =>
  page.one<HTMLInputElement>(`[data-field="${key}"] input`).value;

async function ask(page: AppPage, name: string): Promise<void> {
  await page.type(alias, name);
  await page.click(page.button('Importar do SimBrief'));
}

async function answer(page: AppPage, body: unknown, code = 200): Promise<string> {
  const request = page.http.expectOne((r) => r.url.includes('simbrief'));
  request.flush(JSON.stringify(body), { status: code, statusText: String(code) });
  await page.settle();
  return request.request.url;
}

async function windowOpen(saved = {}) {
  const page = await renderApp({ saved });
  await page.press('d');
  return page;
}

describe('SimBrief', () => {
  it('asks for the alias without calling the service (SB-17)', async () => {
    const page = await windowOpen();

    await page.click(page.button('Importar do SimBrief'));

    expect(status(page)).toBe('Digite o alias da conta do SimBrief.');
    page.http.expectNone(() => true);
  });

  it('asks by user id when the alias is a number, and by name otherwise', async () => {
    const page = await windowOpen();

    await ask(page, '12345');
    expect(await answer(page, fictitiousPlan())).toContain('userid=12345&');
    await ask(page, 'a b');
    expect(await answer(page, fictitiousPlan())).toContain('username=a%20b&');
  });

  it('shows the plan and changes nothing before the confirmation (SB-01 to SB-04)', async () => {
    const page = await windowOpen({ data: { origin: 'SBGR', squawk: '4521' } });
    await ask(page, 'teste');
    expect(status(page)).toBe('Buscando o último voo da conta…');
    expect(page.button('Importar do SimBrief').disabled).toBe(true);

    await answer(page, fictitiousPlan());

    for (const expected of [
      'SBSP → SBRJ',
      'PILOTO FICTICIO',
      'Vai trocar: Origem (SBGR por SBSP).',
      'Vai apagar do voo anterior: Squawk (4521).',
      'Para preencher à mão depois:',
    ]) {
      expect(status(page)).toContain(expected);
    }
    expect(page.saved().data.origin).toBe('SBGR');

    await page.click(page.button('Não é o meu'));
    expect(status(page)).toContain('Nada foi alterado.');
    expect(page.saved().data).toEqual({ origin: 'SBGR', squawk: '4521' });
  });

  it('imports on "É o meu voo", and undo brings the old values back', async () => {
    const page = await windowOpen({ data: { origin: 'SBGR' } });
    await ask(page, 'teste');
    await answer(page, fictitiousPlan());

    await page.click(page.button('É o meu voo'));
    expect(status(page)).toContain('Voo importado.');
    expect(field(page, 'origin')).toBe('SBSP');

    await page.press('Escape');
    await page.click(page.button('Desfazer'));
    expect(page.saved().data).toEqual({ origin: 'SBGR' });
  });

  it('discards a plan not confirmed when the window opens again (SB-15)', async () => {
    const page = await windowOpen();
    await ask(page, 'teste');
    await answer(page, fictitiousPlan());

    await page.press('Escape');
    await page.press('d');

    expect(status(page)).toBe('');
  });

  it('shows the text of the plan as text (SB-16)', async () => {
    const page = await windowOpen();
    await ask(page, 'teste');
    await answer(page, fictitiousPlan());

    expect(status(page)).toContain('<img src=x onerror=window.XSS=1>');
    expect(page.root.querySelector('app-simbrief-panel img')).toBeNull();
  });

  it.each([
    [
      400,
      { fetch: { status: 'Error: Unknown UserID' } },
      'O SimBrief não conhece esse alias. Confira em SimBrief, Account Settings.',
    ],
    [
      400,
      { fetch: { status: 'Error: No plan' } },
      'O SimBrief não devolveu um plano. Resposta: Error: No plan',
    ],
    [200, {}, 'O SimBrief não devolveu um plano. Resposta: vazia'],
  ])('explains an answer %i %j (SB-18, SB-19)', async (code, body, message) => {
    const page = await windowOpen();
    await ask(page, 'teste');

    await answer(page, body, code);

    expect(status(page)).toBe(message);
  });

  it.each(['without connection', 'too late'])(
    'asks to check the internet %s (SB-20)',
    async (how) => {
      const page = await windowOpen();
      await ask(page, 'teste');
      const request = page.http.expectOne(() => true);

      if (how === 'too late') request.error(new TimeoutError() as unknown as ProgressEvent);
      else request.error(new ProgressEvent('error'));
      await page.settle();

      expect(status(page)).toBe(
        'Não foi possível falar com o SimBrief. Confira a internet e tente de novo.',
      );
      expect(page.button('Importar do SimBrief').disabled).toBe(false);
    },
  );
});
