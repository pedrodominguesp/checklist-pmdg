import { Component, computed, ElementRef, inject, linkedSignal, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
  PoButtonModule,
  PoButtonType,
  PoFieldModule,
  PoTableColumn,
  PoTableModule,
} from '@po-ui/ng-components';

import { FlightStore } from '../flight/flight-store';
import { formatNumber } from '../flight-data/weights';
import { AppDialog } from '../shell/app-dialog';
import { Dialogs } from '../shell/dialogs';
import { Message } from '../shell/app-message';
import { NativeField } from '../shell/native-field';

import { airports } from './airports';
import { Metar, visibilityText, windText } from './metar';
import { reportView } from './report-view';
import { parseTaf } from './taf';
import { Clouds } from './clouds';
import { Compass } from './compass';
import { WeatherSession } from './weather-session';

const USED = 'Pronto. Os valores já aparecem nos itens do checklist.';

@Component({
  selector: 'app-weather-window',
  imports: [
    AppDialog,
    Clouds,
    Compass,
    FormField,
    Message,
    NativeField,
    PoButtonModule,
    PoFieldModule,
    PoTableModule,
  ],
  templateUrl: './weather-window.html',
  styleUrl: './weather-window.css',
})
export class WeatherWindow {
  protected readonly submit = PoButtonType.Submit;
  protected readonly dialogs = inject(Dialogs);
  protected readonly session = inject(WeatherSession);
  private readonly store = inject(FlightStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly weather = this.session.weather;
  private readonly typed = signal('');
  protected readonly code = form(this.typed);

  protected readonly airports = computed(() => airports(this.store.state()));
  protected readonly view = computed(() => reportView(this.store.state(), this.weather()));
  protected readonly forecast = computed(() => {
    const taf = this.weather().taf;
    return taf ? parseTaf(taf) : [];
  });
  /** The confirmation is forgotten when the report is redrawn. */
  protected readonly confirmation = linkedSignal({
    source: this.session.drawn,
    computation: () => '',
  });

  private readonly runwayList = computed(() => this.view()?.runways.join(' ') ?? '');
  // po-select keeps the array it receives, so it changes only with the runways.
  protected readonly runwayOptions = computed(() =>
    this.runwayList()
      .split(' ')
      .filter(Boolean)
      .map((value) => ({ label: value, value })),
  );
  protected readonly runway = form(linkedSignal(() => this.weather().runway));

  protected readonly historyColumns: PoTableColumn[] = [
    { property: 'time', label: 'UTC' },
    { property: 'wind', label: 'Vento' },
    { property: 'visibility', label: 'Visib.' },
    { property: 'ceiling', label: 'Teto' },
    { property: 'temperature', label: '°C' },
    { property: 'qnh', label: 'QNH' },
  ];
  protected readonly history = computed(() =>
    this.weather()
      .reports.slice(0, 8)
      .map((report: Metar) => ({
        time: new Date(report.observedAt!).toISOString().slice(11, 16),
        wind: windText(report.wind),
        visibility: visibilityText(report),
        ceiling: report.ceiling === null ? 'Sem teto' : formatNumber(report.ceiling),
        temperature: report.temperature ?? '',
        qnh: report.qnh,
      })),
  );

  constructor() {
    // MT-03: without a known airport, the person types one.
    if (!this.session.open()) {
      setTimeout(() => this.host.querySelector('input')?.focus());
    }
  }

  protected search(): void {
    if (this.session.search(this.typed())) this.typed.set('');
  }

  protected chooseRunway(value: unknown): void {
    const typed = String(value ?? '');
    if (typed.trim().toUpperCase() !== this.weather().runway) this.session.setRunway(typed);
  }

  protected use(): void {
    this.session.use();
    this.confirmation.set(USED);
  }
}
