// Tasks 3.3: texts and actions of the main screen, compared with the HTML.
import { renderApp } from '../../testing/app-page';
import { loadReference } from '../../testing/reference-html';

const rows = 'app-item-row .row';

describe('main screen', () => {
  it('shows the header, the menu, the list and the footer with the texts of the HTML', async () => {
    const page = await renderApp();
    const html = loadReference();

    expect(page.text('.identification p')).toBe(
      `Microsoft Flight Simulator · ${html.text('#total')}`,
    );
    expect(page.text('[data-phase-head] h2')).toBe(html.text('#title'));
    expect(page.text('[data-phase-head] p')).toBe(html.text('#status'));
    expect(page.all('app-phase-nav nav button')).toHaveLength(
      html.document.querySelectorAll('#nav button').length,
    );
    expect(page.all(rows)).toHaveLength(html.document.querySelectorAll('#list .row').length);
    expect(page.texts('app-checklist-view h3')).toEqual(
      [...html.document.querySelectorAll('#list h3')].map((h) => h.textContent),
    );
    expect(page.texts('app-footer-bar button')).toEqual(['Anterior', html.text('#go'), 'Próxima']);
    expect(page.one<HTMLInputElement>('po-search input').placeholder).toBe(
      html.document.querySelector('#q')!.getAttribute('placeholder'),
    );
  });

  it('keeps the note of shortcuts and the credits of the HTML', async () => {
    const page = await renderApp();
    const note = loadReference().document.querySelector('.note')!;
    const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

    expect(page.texts('.note p')).toEqual(
      [...note.querySelectorAll('p')].map((p) => clean(p.textContent!)),
    );
  });

  it('marks with the row and with the main button, and undoes (CK-02, ES-06)', async () => {
    const page = await renderApp();
    expect(page.button('Desfazer').disabled).toBe(true);

    await page.click(page.all(rows)[1]);
    expect(page.all(rows)[1].getAttribute('aria-checked')).toBe('true');
    expect(page.text('.identification p')).toContain('1 de 245');
    expect(page.button('Limpar fase')).toBeTruthy();

    await page.click('[data-main-button] button');
    expect(page.text('.identification p')).toContain('2 de 245');

    await page.click(page.button('Desfazer'));
    await page.click(page.button('Desfazer'));
    expect(page.text('.identification p')).toContain('0 de 245');
    expect(page.button('Desfazer').disabled).toBe(true);
  });

  it('opens a phase from the menu and from the select, and warns of what was left', async () => {
    const page = await renderApp();

    await page.click(page.all('app-phase-nav nav button')[2]);
    expect(page.text('[data-phase-head] h2')).toBe('Partida dos motores');
    expect(page.one('nav [aria-current="step"]').textContent).toContain('Partida dos motores');
    expect(page.text('.late-notice')).toBe(
      '74 itens pendentes antes desta fase. Ir para Preparação da cabine',
    );

    await page.click('.late-notice');
    expect(page.text('[data-phase-head] h2')).toBe('Preparação da cabine');

    const select = 'app-phase-nav select';
    // po-select adds hidden options of its own.
    const options = [...page.one<HTMLSelectElement>(select).options].filter((o) => !o.hidden);
    const label = options[3].text.trim();
    await page.choose(select, label);
    expect(page.text('[data-phase-head] h2')).toBe('Antes do táxi');
    expect(page.one(select).getAttribute('aria-label')).toBe('Fase do voo');
  });

  it('searches every phase, goes to the item found and hides the footer (CK-14, CK-15)', async () => {
    const page = await renderApp();

    await page.type('po-search input', 'combustivel');
    expect(page.text('[data-phase-head] h2')).toBe('Resultado da busca');
    expect(page.text('[data-phase-head] p')).toMatch(/^\d+ itens\. Escolha um/);
    expect(page.root.querySelector('app-footer-bar footer')).toBeNull();
    expect(page.one(rows).getAttribute('role')).toBeNull();

    await page.click(page.all(rows)[0]);
    expect(page.one<HTMLInputElement>('po-search input').value).toBe('');
    expect(page.text('[data-phase-head] h2')).not.toBe('Resultado da busca');
  });

  it('shows and hides the tips, keeping the notes (IF-05)', async () => {
    const page = await renderApp();
    const tip = 'O avião não pode se mover';
    expect(page.text('app-checklist-view')).toContain(tip);

    await page.click('po-switch [role="switch"]');
    expect(page.text('app-checklist-view')).not.toContain(tip);
    expect(page.saved().tips).toBe(false);
    expect(page.one('po-switch [role="switch"]').getAttribute('aria-checked')).toBe('false');
  });

  it('starts a new flight from the header and disables the go-around inside it', async () => {
    const page = await renderApp();

    await page.click(page.button('Arremeter'));
    expect(page.text('[data-phase-head] h2')).toBe('Arremetida');
    expect(page.button('Arremeter').disabled).toBe(true);
    expect(page.texts('app-footer-bar button')[0]).toBe('Voltar');

    await page.click(page.button('Novo voo', 'app-header'));
    expect(page.text('[data-phase-head] h2')).toBe('Preparação da cabine');
  });
});
