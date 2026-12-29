import { FlightEvent } from '../aircraft/models';
import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE } from '../aircraft/positions';
import { FlightState } from '../flight/flight-state';

import { isDone } from './progress';

export interface LogEntry {
  readonly label: string;
  readonly value: string;
}

export const EVENT_LABELS: Readonly<Record<FlightEvent, string>> = {
  offBlocks: 'Calços fora',
  takeoff: 'Decolagem',
  landing: 'Pouso',
  onBlocks: 'Calços',
};

/** CK-18: the computer clock, not the simulator one. */
export function clockTime(time: number): string {
  return new Date(time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

/** CK-16, CK-17 and CK-19 */
export function flightLog(state: FlightState): LogEntry[] {
  const events: [FlightEvent, number][] = [];
  PHASES.slice(0, GO_AROUND_PHASE).forEach((phase, p) =>
    phase.items.forEach((item, i) => {
      if (item.event && isDone(state, p, i)) events.push([item.event, state.done[phase.id][i]]);
    }),
  );
  const at: Partial<Record<FlightEvent, number>> = Object.fromEntries(events);
  const duration = (from: FlightEvent, to: FlightEvent) => {
    const start = at[from];
    const end = at[to];
    if (!start || !end) return '';
    const minutes = Math.round((end - start) / 6e4);
    if (minutes < 0) return '';
    return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, '0')}`;
  };
  const air = duration('takeoff', 'landing');
  const block = duration('offBlocks', 'onBlocks');
  return [
    ...events.map(([event, time]) => ({ label: EVENT_LABELS[event], value: clockTime(time) })),
    ...(air ? [{ label: 'Tempo de voo', value: air }] : []),
    ...(block ? [{ label: 'Tempo total', value: block }] : []),
  ];
}
