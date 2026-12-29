import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { PoButtonModule, PoFieldModule } from '@po-ui/ng-components';

import { FIELD_GROUPS, FIELDS } from '../aircraft/fields.data';
import { FieldKey } from '../aircraft/models';
import { FlightStore } from '../flight/flight-store';
import { FlightData, WeightUnit } from '../flight/flight-state';
import { SimBriefPanel } from '../simbrief/simbrief-panel';
import { AppDialog } from '../shell/app-dialog';
import { Dialogs } from '../shell/dialogs';
import { Message } from '../shell/app-message';
import { NativeField } from '../shell/native-field';

import { checks } from './checks';
import { FieldTexts, fieldTexts, UNCHOSEN } from './data-fields';
import { changeUnit, editField, updateRouteEnds } from './edit';

@Component({
  selector: 'app-data-window',
  imports: [
    AppDialog,
    FormField,
    Message,
    NativeField,
    PoButtonModule,
    PoFieldModule,
    SimBriefPanel,
  ],
  templateUrl: './data-window.html',
  styleUrl: './data-window.css',
})
export class DataWindow {
  protected readonly dialogs = inject(Dialogs);
  private readonly store = inject(FlightStore);

  protected readonly units = [
    { label: 'kg', value: 'kg' },
    { label: 'lb', value: 'lb' },
  ];

  protected readonly groups = FIELD_GROUPS.map((group) => ({
    title: group.title,
    fields: group.keys.map((key) => {
      const { label, example, options } = FIELDS[key];
      return {
        key,
        label,
        example: `Ex.: ${example}`,
        options: options && [
          { label: 'Escolher', value: UNCHOSEN },
          ...options.map((value) => ({ label: value, value })),
        ],
      };
    }),
  }));

  protected readonly fields = form(
    linkedSignal<FlightData, FieldTexts>({
      source: () => this.store.state().data,
      computation: (data, previous) => fieldTexts(data, previous?.value),
    }),
  );
  protected readonly unit = form(linkedSignal(() => this.store.state().unit));
  protected readonly warnings = computed(() =>
    checks(this.store.state().data, this.store.state().unit),
  );

  protected edit(key: FieldKey, value: unknown): void {
    const typed = value === UNCHOSEN ? '' : String(value ?? '');
    // The same object comes back when nothing changed, and nothing is saved.
    const state = this.store.state();
    if (editField(state, key, typed) !== state) {
      this.store.update((current) => editField(current, key, typed));
    }
  }

  protected chooseUnit(value: unknown): void {
    if (value !== this.store.state().unit) {
      this.store.update((state) => changeUnit(state, value as WeightUnit));
    }
  }

  /** Leaving a field: the ends of the route follow airports and runways. */
  protected commit(key: FieldKey): void {
    const state = this.store.state();
    if (updateRouteEnds(state, key) !== state) {
      this.store.update((current) => updateRouteEnds(current, key));
    }
  }
}
