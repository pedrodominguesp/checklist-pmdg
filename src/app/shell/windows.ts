import { inject, Service } from '@angular/core';

import { FlightStore } from '../flight/flight-store';
import { openHelp } from '../help/prompt';
import { SimBriefSession } from '../simbrief/simbrief-session';

import { Dialogs } from './dialogs';

/** Opens each window, preparing what it starts with. */
@Service()
export class Windows {
  private readonly dialogs = inject(Dialogs);
  private readonly store = inject(FlightStore);
  private readonly simbrief = inject(SimBriefSession);

  data(): void {
    this.simbrief.reset();
    this.dialogs.show('data');
  }

  weather(): void {
    this.dialogs.show('weather');
  }

  limits(): void {
    this.dialogs.show('limits');
  }

  help(phase: number, item: number): void {
    // Not saved yet: it goes along with the next save, as in the HTML.
    this.store.set((state) => openHelp(state, phase, item));
    this.dialogs.show('help');
  }
}
