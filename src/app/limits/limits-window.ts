import { Component, computed, inject } from '@angular/core';
import { PoButtonModule, PoTableColumn, PoTableModule } from '@po-ui/ng-components';

import { AUTOLAND_LIMITS, FLAP_SPEEDS, WEIGHT_LIMITS } from '../aircraft/limits.data';
import { limitWarnings } from '../flight-data/checks';
import { formatNumber, weight } from '../flight-data/weights';
import { landingWind } from '../flight-data/wind';
import { FlightStore } from '../flight/flight-store';
import { AppDialog } from '../shell/app-dialog';
import { Dialogs } from '../shell/dialogs';
import { Message } from '../shell/app-message';

@Component({
  selector: 'app-limits-window',
  imports: [AppDialog, Message, PoButtonModule, PoTableModule],
  templateUrl: './limits-window.html',
})
export class LimitsWindow {
  protected readonly dialogs = inject(Dialogs);
  private readonly store = inject(FlightStore);
  private readonly state = this.store.state();

  protected readonly warnings = limitWarnings(this.state.data, this.state.unit);
  protected readonly autoland = AUTOLAND_LIMITS;

  protected readonly weightColumns: PoTableColumn[] = [
    { property: 'name', label: '737-800', type: 'cellTemplate' },
    { property: 'kg', label: 'kg' },
    { property: 'pounds', label: 'lbs' },
  ];
  protected readonly weights = WEIGHT_LIMITS.map((limit) => {
    const typed = weight(this.state.data, limit.key);
    const flight = isNaN(typed) ? '' : `. Seu voo: ${formatNumber(typed)} ${this.state.unit}`;
    return {
      name: limit.name,
      detail: limit.englishName + flight,
      kg: limit.kg.toLocaleString('en-US'),
      pounds: `${limit.thousandsOfPounds}K`,
    };
  });

  protected readonly flapColumns: PoTableColumn[] = [
    { property: 'position', label: 'Posição' },
    { property: 'use', label: 'Uso' },
    { property: 'maxSpeed', label: 'Máx. KIAS' },
    { property: 'autoland', label: 'Autoland' },
  ];
  protected readonly flaps = FLAP_SPEEDS.map((flap) => ({
    ...flap,
    autoland: flap.autoland ? 'Sim' : 'Não',
  }));

  protected readonly landingWindText = computed(() => {
    const wind = landingWind(this.state.data);
    if (!wind) {
      return 'Preencha pista e vento de chegada em Dados do voo para ver proa, cauda e cruzado aqui.';
    }
    const along = wind.head < 0 ? `cauda ${-wind.head}` : `proa ${wind.head}`;
    return `Vento no pouso: ${along} kt, cruzado ${wind.cross} kt, calculado pelo ${wind.from}.`;
  });
}
