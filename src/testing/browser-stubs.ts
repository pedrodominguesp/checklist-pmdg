import { vi } from 'vitest';

/** What jsdom does not have and PO-UI uses. */
export function stubBrowserApis(): void {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe(): void {
        // jsdom has no layout to observe.
      }
      unobserve(): void {
        // jsdom has no layout to observe.
      }
      disconnect(): void {
        // jsdom has no layout to observe.
      }
    },
  );
}
