import { Component, computed, input } from '@angular/core';

import { cloudLayers } from './drawings';
import { Metar } from './metar';

/** Cloud layers by height: an own drawing, PO-UI has nothing like it. */
@Component({
  selector: 'app-clouds',
  template: `
    @let c = drawing();
    <svg viewBox="0 0 340 212" role="img" [attr.aria-label]="c.label">
      @for (mark of c.scale; track $index) {
        <path class="line" [attr.d]="'M52 ' + mark.y + 'H330'" />
        <text class="scale" x="46" [attr.y]="mark.y + 4">{{ mark.text }}</text>
      }
      @for (layer of c.layers; track $index) {
        @for (puff of layer.puffs; track $index) {
          <path class="puff" [attr.d]="puff" />
        }
        <path class="base" [attr.d]="'M52 ' + layer.y + 'H330'" />
        <text class="layer" x="328" [attr.y]="layer.y - 5">{{ layer.text }}</text>
      }
      @if (c.empty) {
        <text class="empty" x="190" y="105">{{ c.empty }}</text>
      }
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      max-height: 260px;
    }

    .line {
      stroke: var(--color-neutral-light-20);
    }

    .scale {
      fill: var(--color-cockpit-secondary-text);
      font-size: 12px;
      text-anchor: end;
    }

    .puff {
      fill: var(--color-cockpit-draw-cloud);
    }

    .base {
      stroke: var(--color-cockpit-value);
      stroke-dasharray: 3 4;
    }

    .layer {
      fill: var(--color-cockpit-value);
      stroke: var(--color-page-background-color-page);
      stroke-width: 4;
      paint-order: stroke;
      font-size: 13px;
      font-weight: 700;
      text-anchor: end;
    }

    .empty {
      fill: var(--color-neutral-dark-90);
      font-size: 15px;
      text-anchor: middle;
    }
  `,
})
export class Clouds {
  readonly report = input.required<Metar>();

  protected readonly drawing = computed(() => cloudLayers(this.report()));
}
