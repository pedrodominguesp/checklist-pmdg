import { inject, Service, signal } from '@angular/core';

import { FlightStore } from '../flight/flight-store';

import { SimBriefClient } from './simbrief-client';
import { applyPlan, PlanSummary, summarize } from './plan-rules';
import { ImportedPlan, readPlan, record, text } from './read-plan';

export type SimBriefView =
  | { readonly kind: 'idle' | 'loading' | 'refused' | 'imported' }
  | { readonly kind: 'message'; readonly text: string; readonly error: boolean }
  | { readonly kind: 'plan'; readonly plan: ImportedPlan; readonly summary: PlanSummary };

/** What the SimBrief part of "Dados do voo" shows. Nothing changes until confirmed (SB-01). */
@Service()
export class SimBriefSession {
  private readonly store = inject(FlightStore);
  private readonly client = inject(SimBriefClient);
  private readonly current = signal<SimBriefView>({ kind: 'idle' });
  private readonly pending = signal(false);

  readonly view = this.current.asReadonly();
  readonly busy = this.pending.asReadonly();

  /** SB-15: opening the window again discards a plan not confirmed. */
  reset(): void {
    this.current.set({ kind: 'idle' });
  }

  async fetch(): Promise<void> {
    const alias = this.store.state().alias.trim();
    this.current.set({ kind: 'idle' });
    if (!alias) {
      this.message('Digite o alias da conta do SimBrief.', false);
      return;
    }
    this.pending.set(true);
    this.current.set({ kind: 'loading' });
    try {
      const answer = await this.client.lastPlan(alias);
      if (answer === null) throw new Error('empty answer');
      const status = text(record(record(answer)['fetch'])['status']);
      if (status !== 'Success') {
        // SB-18 and SB-19
        this.message(
          /unknown/i.test(status)
            ? 'O SimBrief não conhece esse alias. Confira em SimBrief, Account Settings.'
            : `O SimBrief não devolveu um plano. Resposta: ${status || 'vazia'}`,
          true,
        );
        return;
      }
      const plan = readPlan(answer);
      this.current.set({ kind: 'plan', plan, summary: summarize(plan, this.store.state()) });
    } catch {
      // SB-20
      this.message(
        'Não foi possível falar com o SimBrief. Confira a internet e tente de novo.',
        true,
      );
    } finally {
      this.pending.set(false);
    }
  }

  confirm(): void {
    const view = this.current();
    if (view.kind !== 'plan') return;
    this.store.remember(['data', 'plan', 'unit']);
    this.store.update((state) => applyPlan(state, view.plan));
    this.current.set({ kind: 'imported' });
  }

  refuse(): void {
    this.current.set({ kind: 'refused' });
  }

  private message(message: string, error: boolean): void {
    this.current.set({ kind: 'message', text: message, error });
  }
}
