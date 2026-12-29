import { Component, computed, inject } from '@angular/core';
import { PoButtonModule } from '@po-ui/ng-components';

import { GO_AROUND_PHASE, LAST_PHASE } from '../aircraft/positions';
import { FlightStore } from '../flight/flight-store';

import { ChecklistController } from './checklist-controller';
import { SearchState } from './search-box.state';
import { mainButtonLabel } from './view';

/** The bar fixed at the bottom: back, the main action and next (CK-06). */
@Component({
  selector: 'app-footer-bar',
  imports: [PoButtonModule],
  template: `
    @if (!search.query()) {
      <footer>
        <po-button
          [p-label]="backLabel()"
          [p-disabled]="state().phase === 0"
          (p-click)="controller.step(-1)"
        />
        <po-button
          class="main"
          data-main-button
          p-kind="primary"
          [p-label]="mainLabel()"
          (p-click)="controller.main()"
        />
        <po-button p-label="Próxima" [p-disabled]="last()" (p-click)="controller.step(1)" />
      </footer>
    }
  `,
  styles: `
    :host {
      display: block;
      position: sticky;
      z-index: 1;
      inset-block-end: 0;
    }

    footer {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 10px;
      padding: 10px max(16px, 2.5vw, (100% - 1240px) / 2 + 2.5vw);
      border-block-start: 1px solid var(--color-neutral-light-20);
      background: var(--color-cockpit-draw-deep);
    }

    /* On a phone the three buttons share the width without overlapping. */
    @media (max-width: 480px) {
      footer {
        gap: 8px;
        padding-inline: 8px;
      }

      footer ::ng-deep button {
        min-width: 0;
        padding-inline: 8px;
      }
    }

    po-button {
      min-width: 0;
    }

    .main ::ng-deep button {
      width: auto;
      max-width: 100%;
    }

    .main ::ng-deep .po-button-label {
      overflow-wrap: anywhere;
    }

    .main {
      --color: var(--color-cockpit-done);
      --color-hover: var(--color-cockpit-done);
      --color-pressed: var(--color-cockpit-done);
      --text-color: var(--color-cockpit-draw-on-bright);
    }
  `,
})
export class FooterBar {
  protected readonly controller = inject(ChecklistController);
  protected readonly search = inject(SearchState);
  protected readonly state = inject(FlightStore).state;

  protected readonly mainLabel = computed(() => mainButtonLabel(this.state()));
  protected readonly backLabel = computed(() =>
    this.state().phase === GO_AROUND_PHASE ? 'Voltar' : 'Anterior',
  );
  protected readonly last = computed(() => this.state().phase >= LAST_PHASE);
}
