import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { PoSearchComponent, PoSearchModule, PoFieldModule } from '@po-ui/ng-components';

import { PHASES } from '../aircraft/phases.data';
import { GO_AROUND_PHASE } from '../aircraft/positions';
import { FlightStore } from '../flight/flight-store';
import { NativeField } from '../shell/native-field';

import { ChecklistController } from './checklist-controller';
import { doneCount, isComplete } from './progress';
import { SearchState } from './search-box.state';
import { isLate } from './view';

/** IF-05: the search field and the phases, as a list or as a select on narrow screens. */
@Component({
  selector: 'app-phase-nav',
  imports: [FormField, NativeField, PoSearchModule, PoFieldModule],
  templateUrl: './phase-nav.html',
  styleUrl: './phase-nav.css',
})
export class PhaseNav {
  protected readonly controller = inject(ChecklistController);
  protected readonly search = inject(SearchState);
  private readonly store = inject(FlightStore);

  protected readonly searchLiterals = {
    search: 'Buscar item, ex.: flaps',
    clean: 'Limpar busca',
  };

  protected readonly phases = computed(() => {
    const state = this.store.state();
    return PHASES.map((phase, index) => ({
      index,
      title: phase.title,
      count: `${doneCount(state, index)}/${phase.items.length}`,
      complete: isComplete(state, index),
      late: isLate(state, index),
      current: index === state.phase,
      goAround: index === GO_AROUND_PHASE,
    }));
  });

  // po-select keeps the array it receives, so it changes only when a label does.
  private readonly labels = computed(() =>
    this.phases()
      .map((p) => `${p.complete ? '✓ ' : ''}${p.title} (${p.count})`)
      .join('\n'),
  );
  protected readonly options = computed(() =>
    this.labels()
      .split('\n')
      .map((label, value) => ({ label, value })),
  );
  protected readonly selected = form(linkedSignal(() => this.store.state().phase));

  private readonly searchField = viewChild.required(PoSearchComponent);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const input = () => host.querySelector<HTMLInputElement>('po-search input');
    afterNextRender(() => {
      this.search.field = {
        clear: () => {
          this.searchField().clearSearch();
          const field = input();
          if (field) field.value = '';
        },
        focus: () => input()?.focus(),
      };
    });
  }

  protected choose(value: unknown): void {
    if (typeof value === 'number' && value !== this.store.state().phase) {
      this.controller.goTo(value);
    }
  }
}
