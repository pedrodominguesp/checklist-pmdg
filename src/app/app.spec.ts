import { TestBed } from '@angular/core/testing';

// The HTML is the reference for every text on the screen (DÚVIDA-001).
import referenceHtml from '../../737-800.html' with { loader: 'text' };
import indexHtml from '../index.html' with { loader: 'text' };

import { stubBrowserApis } from '../testing/browser-stubs';

import { App } from './app';

const TITLE = 'Boeing 737-800 PMDG';
const SUBTITLE = 'Microsoft Flight Simulator';
// The counter of a new flight, as the HTML writes it.
const COUNTER = '0 de 245 itens feitos';
const WARNING = 'Somente para simulação. Não use em voo real.';

async function render(): Promise<HTMLElement> {
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

function parse(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('App', () => {
  beforeEach(() => {
    stubBrowserApis();
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('shows the title, subtitle and simulation warning of the HTML', async () => {
    const page = await render();

    expect(page.querySelector('h1')?.textContent?.trim()).toBe(TITLE);
    expect(page.textContent).toContain(`${SUBTITLE} · ${COUNTER}`);
    expect(page.textContent).toContain(WARNING);
  });

  it('keeps those texts identical to the reference', () => {
    const reference = parse(referenceHtml);

    expect(reference.querySelector('h1')?.textContent).toBe(TITLE);
    // In the HTML the counter is written by script after the subtitle.
    expect(reference.querySelector('header p')?.textContent).toBe(`${SUBTITLE} · `);
    expect(reference.body.textContent).toContain(WARNING);
  });

  it('declares the language and tab title of the reference', () => {
    const reference = parse(referenceHtml);
    const index = parse(indexHtml);

    expect(index.title).toBe(reference.title);
    expect(index.documentElement.lang).toBe(reference.documentElement.lang);
    expect(index.querySelector('link[rel=icon]')?.getAttribute('href')).toBe('data:,');
  });

  it('offers the controls of the HTML header, in the same order', async () => {
    const page = await render();
    const tools = page.querySelectorAll('app-header .tools button, app-header .tools po-switch');
    const names = [...tools].map((control) => control.textContent?.trim()).filter(Boolean);
    const reference = [...parse(referenceHtml).querySelectorAll('.tools button')].map((button) =>
      // The HTML writes the label of the go-around button and the counts by script.
      button.textContent?.trim(),
    );

    // Voice is left out: jsdom has no speech synthesis (IF-16).
    expect(names).toEqual([...reference.filter((name) => name !== 'Voz'), 'Tema claro']);
  });
});
