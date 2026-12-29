// Renders the whole application for the screen tests, with the outside services faked.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { App } from '../app/app';
import { FLIGHT_STORAGE_KEY } from '../app/flight/flight-storage';
import { FlightState, INITIAL_STATE } from '../app/flight/flight-state';

import { stubBrowserApis } from './browser-stubs';

export interface AppPageOptions {
  readonly saved?: Partial<FlightState>;
  /** Without it, the browser has no speech synthesis, as jsdom. */
  readonly speech?: boolean;
}

export async function renderApp(options: AppPageOptions = {}) {
  vi.unstubAllGlobals();
  stubBrowserApis();
  localStorage.clear();
  document.body.innerHTML = '';
  const spoken: { text: string; lang: string }[] = [];
  if (options.speech) {
    vi.stubGlobal('speechSynthesis', {
      cancel: () => undefined,
      speak: (u: { text: string; lang: string }) => spoken.push({ text: u.text, lang: u.lang }),
    });
    vi.stubGlobal(
      'SpeechSynthesisUtterance',
      class {
        lang = '';
        constructor(readonly text: string) {}
      },
    );
  }
  Element.prototype.scrollIntoView ??= () => undefined;
  if (options.saved) {
    localStorage.setItem(
      FLIGHT_STORAGE_KEY,
      JSON.stringify({ ...INITIAL_STATE, ...options.saved }),
    );
  }

  TestBed.resetTestingModule();
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const root = fixture.nativeElement as HTMLElement;
  const http = TestBed.inject(HttpTestingController);

  /** Waits for the screen, including what PO-UI leaves for the next turn. */
  async function settle(): Promise<void> {
    for (let i = 0; i < 3; i++) {
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
  }
  await settle();

  const all = <T extends Element = HTMLElement>(selector: string): T[] => [
    ...root.querySelectorAll<T & Element>(selector),
  ];
  function one<T extends Element = HTMLElement>(selector: string): T {
    const found = root.querySelector<T & Element>(selector);
    if (!found) throw new Error(`Not on the screen: ${selector}`);
    return found;
  }
  const clean = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
  const text = (selector: string) => clean(root.querySelector(selector)?.textContent);
  const texts = (selector: string) => all(selector).map((e) => clean(e.textContent));

  /** The button with exactly that text, inside the given part of the screen. */
  function button(label: string, within?: string): HTMLButtonElement {
    const scope = within ? one(within) : root;
    const found = [...scope.querySelectorAll('button')].find((b) => clean(b.textContent) === label);
    if (!found) throw new Error(`No button "${label}"`);
    return found;
  }
  async function click(target: string | Element): Promise<void> {
    (typeof target === 'string' ? one(target) : (target as HTMLElement)).dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    );
    await settle();
  }
  async function press(
    key: string,
    init: KeyboardEventInit = {},
    target: Element = document.body,
  ): Promise<KeyboardEvent> {
    const event = new KeyboardEvent('keydown', {
      key,
      bubbles: true,
      cancelable: true,
      ...init,
    });
    // The listener is on the window, which the body of the test document reaches.
    target.dispatchEvent(event);
    await settle();
    return event;
  }
  async function type(selector: string, value: string): Promise<void> {
    const field = one<HTMLInputElement>(selector);
    field.focus();
    field.value = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
    await settle();
  }
  async function choose(selector: string, label: string): Promise<void> {
    const field = one<HTMLSelectElement>(selector);
    field.selectedIndex = [...field.options].findIndex((o) => clean(o.text) === label);
    field.dispatchEvent(new Event('change', { bubbles: true }));
    await settle();
  }
  const saved = (): FlightState => JSON.parse(localStorage.getItem(FLIGHT_STORAGE_KEY) ?? 'null');

  return {
    root,
    http,
    spoken,
    settle,
    all,
    one,
    text,
    texts,
    button,
    click,
    press,
    type,
    choose,
    saved,
  };
}

export type AppPage = Awaited<ReturnType<typeof renderApp>>;
