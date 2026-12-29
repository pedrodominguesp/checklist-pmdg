import { toggleItem } from '../checklist/actions';

import { INITIAL_STATE } from './flight-state';
import { FLIGHT_STORAGE_KEY, loadFlight, saveFlight } from './flight-storage';

function storageWith(value: string | null): Pick<Storage, 'getItem'> {
  return { getItem: (key) => (key === FLIGHT_STORAGE_KEY ? value : null) };
}

describe('flight storage', () => {
  beforeEach(() => localStorage.clear());

  it('saves everything under its own key and reads it back (ES-01, ES-02, ES-03)', () => {
    const state = {
      ...toggleItem(INITIAL_STATE, 0, 1000),
      data: { squawk: '4521' },
      plan: { runways: { SBSP: [{ id: '17R', course: 147 }] }, eta: 5 },
      unit: 'lb' as const,
      alias: 'piloto',
      voice: true,
      tips: false,
      doubt: 'e agora?',
      helpFor: [1, 2] as const,
    };
    saveFlight(localStorage, state);

    expect(loadFlight(localStorage)).toEqual(state);
    expect(localStorage.getItem('b738-checklist-v1')).toBeNull();
  });

  it('does not read what the HTML version saved (DÚVIDA-005)', () => {
    localStorage.setItem('b738-checklist-v1', JSON.stringify({ done: {}, alias: 'html' }));
    localStorage.setItem('pmdg737-checklist-v1', JSON.stringify({ alias: 'antiga' }));

    expect(loadFlight(localStorage)).toEqual(INITIAL_STATE);
  });

  it.each([null, '', '{', 'null', '42', '"text"', '{"alias":"x"}'])(
    'opens empty when the saved value is %s (ES-05)',
    (value) => {
      expect(loadFlight(storageWith(value))).toEqual(INITIAL_STATE);
    },
  );

  it('fixes a phase or item that does not exist', () => {
    const state = loadFlight(storageWith(JSON.stringify({ done: {}, phase: 99, item: 99 })));

    expect([state.phase, state.item]).toEqual([0, 0]);
  });

  it('goes on without a warning when the browser does not allow it (ES-04)', () => {
    const blocked = {
      getItem: () => {
        throw new DOMException('blocked', 'SecurityError');
      },
      setItem: () => {
        throw new DOMException('blocked', 'SecurityError');
      },
    };

    expect(loadFlight(blocked)).toEqual(INITIAL_STATE);
    expect(() => saveFlight(blocked, INITIAL_STATE)).not.toThrow();
  });
});
