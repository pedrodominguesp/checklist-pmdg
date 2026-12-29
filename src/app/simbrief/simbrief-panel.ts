import { Component, computed, ElementRef, inject, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { PoButtonModule, PoButtonType, PoFieldModule } from '@po-ui/ng-components';

import { FlightStore } from '../flight/flight-store';
import { Message } from '../shell/app-message';
import { NativeField } from '../shell/native-field';

import { Change } from './plan-rules';
import { SimBriefSession } from './simbrief-session';

const listed = (changes: readonly Change[]) =>
  changes
    .map((c) => `${c.name} (${c.after === undefined ? c.before : `${c.before} por ${c.after}`})`)
    .join(', ');

/** The SimBrief part of "Dados do voo". */
@Component({
  selector: 'app-simbrief-panel',
  imports: [FormField, Message, NativeField, PoButtonModule, PoFieldModule],
  templateUrl: './simbrief-panel.html',
  styleUrl: './simbrief-panel.css',
})
export class SimBriefPanel {
  protected readonly submit = PoButtonType.Submit;
  protected readonly session = inject(SimBriefSession);
  private readonly store = inject(FlightStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly alias = form(linkedSignal(() => this.store.state().alias));

  protected readonly message = computed(() => {
    const view = this.session.view();
    return view.kind === 'message' ? view : null;
  });
  protected readonly card = computed(() => {
    const view = this.session.view();
    if (view.kind !== 'plan') return null;
    const summary = view.summary;
    return {
      ...summary,
      replacedText: listed(summary.replaced),
      erasedText: listed(summary.erased),
      toFillText: summary.toFill.join(', ') || 'nada',
    };
  });

  protected type(value: unknown): void {
    const alias = String(value ?? '');
    if (alias !== this.store.state().alias) {
      this.store.update((state) => ({ ...state, alias }));
    }
  }

  protected async fetch(): Promise<void> {
    await this.session.fetch();
    if (!this.store.state().alias.trim()) this.host.querySelector('input')?.focus();
  }
}
