// The texts of the checklist screen, derived from the state.
import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE, LAST_PHASE } from '../aircraft/positions';
import { FlightState } from '../flight/flight-state';

import { clockTime } from './flight-log';
import {
  doneCount,
  firstOpenPhase,
  isComplete,
  targetItem,
  TOTAL_ITEMS,
  totalDone,
} from './progress';

export const SEARCH_TITLE = 'Resultado da busca';

export function counterText(state: FlightState): string {
  return `${totalDone(state)} de ${TOTAL_ITEMS} itens feitos`;
}

export function searchStatus(hits: number): string {
  return hits
    ? `${hits} ${hits > 1 ? 'itens' : 'item'}. Escolha um para ir até a fase.`
    : 'Nenhum item encontrado. Tente o nome em inglês, como aparece no painel.';
}

export function phaseStatus(state: FlightState): string {
  const phase = PHASES[state.phase];
  const detail = isComplete(state, state.phase)
    ? `completo às ${clockTime(Math.max(...Object.values(state.done[phase.id])))}`
    : `${doneCount(state, state.phase)} de ${phase.items.length} itens feitos`;
  return `${phase.englishName} · ${detail}`;
}

/** CK-06 and CK-13: what the main button does, said on it. */
export function mainButtonLabel(state: FlightState): string {
  if (!isComplete(state, state.phase)) {
    const item = PHASES[state.phase].items[targetItem(state)];
    return `Marcar ${item.name.replace(/^-/, '')}`;
  }
  if (state.phase === GO_AROUND_PHASE) return 'Refazer aproximação e pouso';
  if (state.phase < LAST_PHASE) return `Ir para ${PHASES[state.phase + 1].title}`;
  const open = firstOpenPhase(state);
  return open < 0
    ? 'Voo completo. Iniciar novo voo'
    : `Voltar aos pendentes: ${PHASES[open].title}`;
}

/** A phase left behind with pending items. Not in the go-around (CK-07). */
export function isLate(state: FlightState, phase: number): boolean {
  return state.phase < GO_AROUND_PHASE && phase < state.phase && !isComplete(state, phase);
}

/** CK-07: the notice about pending items of earlier phases, or ''. */
export function lateNotice(state: FlightState): string {
  const open = PHASES.map((phase, p) =>
    isLate(state, p) ? phase.items.length - doneCount(state, p) : 0,
  );
  const missing = open.reduce((a, b) => a + b, 0);
  if (!missing) return '';
  const first = PHASES[Math.max(0, open.findIndex(Boolean))].title;
  const noun = missing > 1 ? 'itens pendentes' : 'item pendente';
  return `${missing} ${noun} antes desta fase. Ir para ${first}`;
}
