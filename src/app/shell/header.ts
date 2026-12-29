import { Component, computed, inject } from '@angular/core';
import { PoButtonModule, PoSwitchModule } from '@po-ui/ng-components';

import { APPROACH_PHASE, GO_AROUND_PHASE, LANDING_PHASE } from '../aircraft/positions';
import { ChecklistController } from '../checklist/checklist-controller';
import { totalDone, TOTAL_ITEMS } from '../checklist/progress';
import { counterText } from '../checklist/view';
import { checks, dataButtonLabel } from '../flight-data/checks';
import { FlightStore } from '../flight/flight-store';
import { ThemeToggle } from '../theme/theme-toggle';

import { Speech } from './speech';
import { Windows } from './windows';

@Component({
  selector: 'app-header',
  imports: [PoButtonModule, PoSwitchModule, ThemeToggle],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly store = inject(FlightStore);
  protected readonly controller = inject(ChecklistController);
  protected readonly windows = inject(Windows);
  protected readonly speechSupported = inject(Speech).supported;

  private readonly state = this.store.state;

  protected readonly counter = computed(() => counterText(this.state()));
  protected readonly progress = computed(() => (totalDone(this.state()) / TOTAL_ITEMS) * 100);
  protected readonly warnings = computed(() => checks(this.state().data, this.state().unit).length);
  protected readonly dataLabel = computed(() => dataButtonLabel(this.warnings()));
  protected readonly goingAround = computed(() => this.state().phase === GO_AROUND_PHASE);
  protected readonly nearLanding = computed(() => {
    const phase = this.state().phase;
    return phase === APPROACH_PHASE || phase === LANDING_PHASE;
  });

  // po-switch breaks when bound to Signal Forms, so it takes its value directly.
  protected readonly tips = computed(() => this.state().tips);
  protected readonly voice = computed(() => this.state().voice);

  protected changeTips(on: boolean): void {
    if (on !== this.state().tips) this.controller.toggleTips();
  }

  protected changeVoice(on: boolean): void {
    if (on !== this.state().voice) this.controller.toggleVoice();
  }
}
