import { TestBed } from '@angular/core/testing';

// The HTML is the reference for every text on the screen (DÚVIDA-001).
import referenceHtml from '../../737-800.html' with { loader: 'text' };
import indexHtml from '../index.html' with { loader: 'text' };

import { App } from './app';

const TITLE = 'Boeing 737-800 PMDG';
const SUBTITLE = 'Microsoft Flight Simulator';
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
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('shows the title, subtitle and simulation warning of the HTML', async () => {
    const page = await render();

    expect(page.querySelector('h1')?.textContent?.trim()).toBe(TITLE);
    expect(page.textContent).toContain(SUBTITLE);
    expect(page.textContent).toContain(WARNING);
  });

  it('keeps those texts identical to the reference', () => {
    const reference = parse(referenceHtml);

    expect(reference.querySelector('h1')?.textContent).toBe(TITLE);
    // In the HTML the subtitle is followed by the item counter, an area not ported yet.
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

  it('offers no control of an area that was not ported', async () => {
    const page = await render();
    const controls = page.querySelectorAll('button, input, select, a[href]');

    expect([...controls].map((control) => control.textContent?.trim())).toEqual(['Tema claro']);
  });
});
