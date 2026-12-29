import { Component, computed, inject } from '@angular/core';
import { PoButtonModule } from '@po-ui/ng-components';

import { PHASES } from '../aircraft/phases.data';
import { FlightStore } from '../flight/flight-store';

import { ChecklistController } from './checklist-controller';
import { flightLog } from './flight-log';
import { ItemRow } from './item-row';
import { doneCount } from './progress';
import { SearchState } from './search-box.state';
import { lateNotice, phaseStatus, SEARCH_TITLE, searchStatus } from './view';

/** The phase on screen, or the result of the search. */
@Component({
  selector: 'app-checklist-view',
  imports: [ItemRow, PoButtonModule],
  templateUrl: './checklist-view.html',
  styleUrl: './checklist-view.css',
})
export class ChecklistView {
  protected readonly controller = inject(ChecklistController);
  protected readonly search = inject(SearchState);
  private readonly store = inject(FlightStore);

  private readonly state = this.store.state;
  protected readonly searching = computed(() => !!this.search.query());
  private readonly phase = computed(() => PHASES[this.state().phase]);

  protected readonly title = computed(() => (this.searching() ? SEARCH_TITLE : this.phase().title));
  protected readonly status = computed(() =>
    this.searching() ? searchStatus(this.search.hits().length) : phaseStatus(this.state()),
  );
  protected readonly late = computed(() => (this.searching() ? '' : lateNotice(this.state())));
  protected readonly clearable = computed(
    () => !this.searching() && doneCount(this.state(), this.state().phase) > 0,
  );
  protected readonly restartable = computed(() => !this.searching() && !!this.phase().canRestart);
  protected readonly log = computed(() => (this.searching() ? [] : flightLog(this.state())));

  protected readonly rows = computed(() => {
    const phase = this.state().phase;
    return this.phase().items.map((_, item) => {
      const heading = this.phase().headings[item];
      return {
        key: `${phase}:${item}`,
        phase,
        item,
        heading: heading?.slice(1),
        // A heading starting with `~` is a group, not a trigger.
        group: !!heading?.startsWith('~'),
      };
    });
  });
}
