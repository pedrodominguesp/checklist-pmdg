import { TestBed } from '@angular/core/testing';

import { toggleItem } from '../checklist/actions';

import { FLIGHT_STORAGE_KEY } from './flight-storage';
import { FlightStore } from './flight-store';
import { HISTORY_LIMIT } from './history';

describe('FlightStore', () => {
  beforeEach(() => localStorage.clear());

  const saved = () => JSON.parse(localStorage.getItem(FLIGHT_STORAGE_KEY) ?? 'null');

  it('saves each change at once and reopens at the same point (ES-03)', () => {
    TestBed.inject(FlightStore).update((state) => toggleItem(state, 0, 1));

    expect(saved().done).toEqual({ secure: { 0: 1 } });
    TestBed.resetTestingModule();
    expect(TestBed.inject(FlightStore).state().item).toBe(1);
  });

  it('keeps working when saving fails (ES-04)', () => {
    const spy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const store = TestBed.inject(FlightStore);

    expect(() => store.update((state) => toggleItem(state, 0, 1))).not.toThrow();
    expect(store.state().done).toEqual({ secure: { 0: 1 } });
    spy.mockRestore();
  });

  it('has nothing to undo when the page opens (ES-08)', () => {
    const store = TestBed.inject(FlightStore);

    expect(store.canUndo()).toBe(false);
    expect(store.undo()).toBe(false);
  });

  it('undoes one action at a time (ES-06)', () => {
    const store = TestBed.inject(FlightStore);
    for (const item of [0, 1]) {
      store.remember();
      store.update((state) => toggleItem(state, item, item + 1));
    }

    store.undo();
    expect(store.state().done).toEqual({ secure: { 0: 1 } });
    store.undo();
    expect(store.state().done).toEqual({});
    expect(store.canUndo()).toBe(false);
  });

  it('does not undo what was changed without being remembered (ES-07)', () => {
    const store = TestBed.inject(FlightStore);
    store.remember();
    store.update((state) => ({ ...state, data: { squawk: '1200' }, unit: 'lb', tips: false }));

    store.undo();

    expect(store.state()).toMatchObject({ data: { squawk: '1200' }, unit: 'lb', tips: false });
  });

  it('brings back every field of the flight data, later edits included (ES-09)', () => {
    const store = TestBed.inject(FlightStore);
    store.update((state) => ({ ...state, data: { squawk: '1200' } }));
    store.remember(['data']);
    store.update((state) => ({ ...state, data: { ...state.data, destinationQnh: '1015' } }));
    store.update((state) => ({ ...state, data: { ...state.data, squawk: '4521' } }));

    store.undo();

    expect(store.state().data).toEqual({ squawk: '1200' });
  });

  it('keeps at most 200 actions (ES-08)', () => {
    const store = TestBed.inject(FlightStore);
    for (let n = 0; n < HISTORY_LIMIT + 5; n++) {
      store.remember();
      store.update((state) => ({ ...state, item: n % 10 }));
    }
    let undone = 0;
    while (store.undo()) undone++;

    expect(HISTORY_LIMIT).toBe(200);
    expect(undone).toBe(200);
  });
});
