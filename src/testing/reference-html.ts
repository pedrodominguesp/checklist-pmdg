// Runs the script of 737-800.html inside the test, so that the Angular code is compared with the
// HTML itself instead of with values copied by hand (design of `portar-checklist`).
import html from '../../737-800.html' with { loader: 'text' };

/** A speech utterance requested by the HTML. */
export interface SpokenText {
  text: string;
  lang: string;
}

export interface ReferenceOptions {
  /** Saved state the page starts with, as the HTML wrote it. */
  saved?: unknown;
  /** Answer of each request the page makes. */
  fetch?: (url: string) => Promise<unknown>;
}

// The HTML is untyped: what it exposes is compared as plain values.
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ReferencePage {
  document: Document;
  spoken: SpokenText[];
  storage: Map<string, string>;
  /** Value of any name declared by the script, functions included. */
  get<T = any>(expression: string): T;
  /** Dispatches a keydown on the target, as the person pressing a key. */
  press(key: string, options?: KeyboardEventInit, target?: Element): void;
  click(selector: string): void;
  /** Types in a field: value, then `input` and `change`. */
  type(selector: string, value: string): void;
  text(selector: string): string;
}

export function loadReference(options: ReferenceOptions = {}): ReferencePage {
  const source = /<script>([\s\S]*)<\/script>/.exec(html)![1];
  const document = new DOMParser().parseFromString(html.replace(source, ''), 'text/html');
  const storage = new Map<string, string>();
  if (options.saved !== undefined) {
    storage.set('b738-checklist-v1', JSON.stringify(options.saved));
  }
  const spoken: SpokenText[] = [];
  const listeners: ((event: Event) => void)[] = [];

  // jsdom has no layout nor modal dialogs.
  for (const dialog of document.querySelectorAll('dialog')) {
    Object.assign(dialog, {
      showModal: () => dialog.setAttribute('open', ''),
      close: () => dialog.removeAttribute('open'),
    });
  }
  Object.defineProperty(document, 'activeElement', { get: () => document.body });
  for (const prototype of [Element.prototype, HTMLElement.prototype]) {
    (prototype as any).scrollIntoView ??= () => undefined;
  }

  const speech = {
    cancel: () => undefined,
    speak: (utterance: SpokenText) => spoken.push({ text: utterance.text, lang: utterance.lang }),
  };
  class Utterance {
    lang = '';
    constructor(public text: string) {}
  }
  const scope = {
    document,
    window: { speechSynthesis: speech },
    speechSynthesis: speech,
    SpeechSynthesisUtterance: Utterance,
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => void storage.set(key, String(value)),
    },
    addEventListener: (_: string, listener: (event: Event) => void) => listeners.push(listener),
    ResizeObserver: class {
      observe(): void {
        return undefined;
      }
    },
    navigator: {},
    fetch: options.fetch ?? (() => Promise.reject(new Error('offline'))),
  };

  // The script is one block; the last brace closes it. The accessor keeps its names reachable.
  const end = source.lastIndexOf('}');
  const script = `${source.slice(0, end)}\nreturn (__name) => eval(__name);\n}`;
  const get = new Function(...Object.keys(scope), script)(...Object.values(scope)) as <T>(
    name: string,
  ) => T;

  const element = <T extends Element>(selector: string): T => {
    const found = document.querySelector<T>(selector);
    if (!found) throw new Error(`Not found in the HTML page: ${selector}`);
    return found;
  };
  const dispatch = (target: Element, type: string) => {
    const event = new Event(type, { bubbles: true });
    const handler = `on${type}`;
    // Handlers were assigned as properties on elements of a document without a window.
    for (let node: any = target; node; node = node.parentNode) {
      if (typeof node[handler] === 'function') {
        Object.defineProperty(event, 'target', { configurable: true, value: target });
        node[handler](event);
      }
    }
  };

  return {
    document,
    spoken,
    storage,
    get,
    press(key, init = {}, target = document.body) {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init });
      Object.defineProperty(event, 'target', { value: target });
      for (const listener of listeners) listener(event);
    },
    click(selector) {
      const target = element<HTMLButtonElement>(selector);
      if (target.disabled) return;
      const event = { target, detail: 1, preventDefault: () => undefined };
      for (let node: any = target; node; node = node.parentNode) node.onclick?.(event);
    },
    type(selector, value) {
      const field = element<HTMLInputElement>(selector);
      field.value = value;
      dispatch(field, 'input');
      dispatch(field, 'change');
    },
    text: (selector) => element(selector).textContent ?? '',
  };
}
