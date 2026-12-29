// Expected values come from the domain carrier of the checklist.
import { PHASES } from '../aircraft/phases.data';
import { FlightState, INITIAL_STATE } from '../flight/flight-state';

import { clearPhase, goAround, goToPhase, newFlight, secondApproach, toggleItem } from './actions';
import { chips } from './chips';
import { flightLog } from './flight-log';
import { isComplete, pendingFrom, TOTAL_ITEMS, totalDone } from './progress';
import { search } from './search';
import { counterText, lateNotice, mainButtonLabel } from './view';

const CRUISE = 8;
const APPROACH = 10;
const LANDING = 11;
const LAST = 14;
const GO_AROUND = 15;

function complete(state: FlightState, ...phases: number[]): FlightState {
  const done = { ...state.done };
  for (const p of phases) {
    done[PHASES[p].id] = Object.fromEntries(PHASES[p].items.map((_, i) => [i, 1000]));
  }
  return { ...state, done };
}

const everything = () => complete(INITIAL_STATE, ...Array.from({ length: GO_AROUND }, (_, p) => p));

describe('checklist rules', () => {
  it('has 245 items in 15 phases; the 11 of the go-around do not count (CK-01)', () => {
    expect(TOTAL_ITEMS).toBe(245);
    expect(PHASES).toHaveLength(16);
    expect(PHASES[GO_AROUND].items).toHaveLength(11);
    expect(counterText(complete(everything(), GO_AROUND))).toBe('245 de 245 itens feitos');
    expect(totalDone(complete(INITIAL_STATE, GO_AROUND))).toBe(0);
  });

  it('records the time and moves to the next pending item, wrapping around (CK-02)', () => {
    let state = toggleItem(INITIAL_STATE, 0, 42);
    expect([state.done['secure'][0], state.item]).toEqual([42, 1]);

    const last = PHASES[0].items.length - 1;
    state = toggleItem(INITIAL_STATE, last, 1);
    expect(state.item).toBe(0);
  });

  it('erases the time when unmarking and stays on the item (CK-03)', () => {
    const state = toggleItem(toggleItem(INITIAL_STATE, 3, 1), 3, 2);

    expect(state.done['secure']).toEqual({});
    expect(state.item).toBe(3);
  });

  it('accepts items and phases in any order (CK-04)', () => {
    const state = toggleItem(goToPhase(INITIAL_STATE, LANDING), 5, 1);

    expect(state.done['landing']).toEqual({ 5: 1 });
  });

  it('opens a phase on its first pending item (CK-05)', () => {
    const state = goToPhase(toggleItem(INITIAL_STATE, 0, 1), 0);

    expect(state.item).toBe(1);
    expect(pendingFrom(complete(state, 0), 0, 0)).toBe(PHASES[0].items.length - 1);
  });

  it('names what the main button does on a complete phase (CK-06)', () => {
    expect(mainButtonLabel(complete(INITIAL_STATE, 0))).toBe('Ir para Antes da partida');
    const last = { ...INITIAL_STATE, phase: LAST };
    expect(mainButtonLabel(complete(last, LAST))).toBe(
      'Voltar aos pendentes: Preparação da cabine',
    );
    expect(mainButtonLabel({ ...everything(), phase: LAST })).toBe(
      'Voo completo. Iniciar novo voo',
    );
  });

  it('warns about earlier pending items without blocking, except in the go-around (CK-07)', () => {
    const state = goToPhase(INITIAL_STATE, 1);

    expect(lateNotice(state)).toBe(
      `${PHASES[0].items.length} itens pendentes antes desta fase. Ir para Preparação da cabine`,
    );
    expect(toggleItem(state, 0, 1).done['before_start']).toEqual({ 0: 1 });
    expect(lateNotice(goToPhase(state, GO_AROUND))).toBe('');
  });

  it('clears only the current phase (CK-08)', () => {
    const state = clearPhase(goToPhase(complete(INITIAL_STATE, 0, 1), 1));

    expect(state.done['before_start']).toBeUndefined();
    expect(isComplete(state, 0)).toBe(true);
    expect(state.item).toBe(0);
  });

  it('erases marks, flight data and plan on a new flight, keeping preferences (CK-09)', () => {
    const state = newFlight({
      ...everything(),
      phase: LAST,
      data: { squawk: '4521' },
      plan: { runways: {}, eta: null },
      alias: 'piloto',
      unit: 'lb',
      voice: true,
      tips: false,
    });

    expect([state.done, state.data, state.plan, state.phase]).toEqual([{}, {}, null, 0]);
    expect(state).toMatchObject({ alias: 'piloto', unit: 'lb', voice: true, tips: false });
  });

  it('unmarks the go-around list and keeps where it came from (CK-10, CK-12)', () => {
    const state = goAround(goToPhase(complete(INITIAL_STATE, GO_AROUND), LANDING));

    expect([state.phase, state.item, state.returnPhase]).toEqual([GO_AROUND, 0, LANDING]);
    expect(state.done['goaround']).toBeUndefined();
  });

  it('keeps the go-around list when it is opened from the menu (CK-11)', () => {
    const state = goToPhase(complete(INITIAL_STATE, GO_AROUND), GO_AROUND);

    expect(isComplete(state, GO_AROUND)).toBe(true);
  });

  it('redoes approach and landing after a go-around (CK-13)', () => {
    const state = complete(INITIAL_STATE, APPROACH, LANDING, GO_AROUND, CRUISE);
    const next = secondApproach({ ...state, phase: GO_AROUND });

    expect(next.phase).toBe(APPROACH);
    expect(Object.keys(next.done)).toEqual([PHASES[CRUISE].id]);
  });

  it('searches name, action, tip and note, ignoring accents and case (CK-14)', () => {
    expect(search('combustivel').length).toBeGreaterThan(0);
    expect(search('COMBUSTÍVEL')).toEqual(search('combustivel'));
    expect(search('GROUND SERVICES').length).toBeGreaterThan(0); // only in notes
    expect(search('go-around attitude')[0].phase).toBe(GO_AROUND);
    expect(search('   ')).toEqual([]);
  });

  it('goes to the chosen result without marking it (CK-15)', () => {
    const [hit] = search('autobrake');
    const state = goToPhase(INITIAL_STATE, hit.phase, hit.item);

    expect([state.phase, state.item, state.done]).toEqual([hit.phase, hit.item, {}]);
  });

  describe('flight times', () => {
    const at = (minutes: number) => new Date(2026, 0, 1, 10, minutes).getTime();
    function events(times: Partial<Record<'pushback' | 'clock' | 'touch' | 'park', number>>) {
      const find = (event: string) => {
        const phase = PHASES.findIndex((p) => p.items.some((item) => item.event === event));
        return { phase, item: PHASES[phase].items.findIndex((item) => item.event === event) };
      };
      const names = { pushback: 'offBlocks', clock: 'takeoff', touch: 'landing', park: 'onBlocks' };
      let state = INITIAL_STATE;
      for (const [name, time] of Object.entries(times)) {
        const { phase, item } = find(names[name as keyof typeof names]);
        state = toggleItem({ ...state, phase }, item, at(time));
      }
      return flightLog(state).map((e) => `${e.label} ${e.value}`);
    }

    it('records the four events and both durations (CK-16, CK-17, CK-18)', () => {
      expect(events({ pushback: 0, clock: 12, touch: 77, park: 85 })).toEqual([
        'Calços fora 10:00',
        'Decolagem 10:12',
        'Pouso 11:17',
        'Calços 11:25',
        'Tempo de voo 1h05',
        'Tempo total 1h25',
      ]);
    });

    it('hides a duration with a missing event or a negative result (CK-19)', () => {
      expect(events({ clock: 12 })).toEqual(['Decolagem 10:12']);
      expect(events({ clock: 30, touch: 10 })).toEqual(['Decolagem 10:30', 'Pouso 10:10']);
    });
  });

  it('shows the flight data on the item under the FMC name, empty ones left out (CK-20)', () => {
    const state = { ...INITIAL_STATE, data: { squawk: '4521', originQnh: '1018' } };

    expect(chips([{ key: 'squawk' }, { key: 'sid' }, { key: 'originQnh' }], state)).toEqual([
      'Squawk 4521',
      'QNH 1018',
    ]);
  });

  it('does not repeat origin and destination when there is a route (CK-21)', () => {
    const fields = [
      { key: 'route' },
      { key: 'origin', label: 'ORIGIN' },
      { key: 'destination', label: 'DEST' },
    ] as const;
    const data = { origin: 'SBSP', destination: 'SBRJ' };

    expect(chips(fields, { ...INITIAL_STATE, data })).toEqual(['ORIGIN SBSP', 'DEST SBRJ']);
    expect(chips(fields, { ...INITIAL_STATE, data: { ...data, route: 'SBSP DCT SBRJ' } })).toEqual([
      'Rota SBSP DCT SBRJ',
    ]);
  });
});
