import { Component, computed, input } from '@angular/core';

import { compass } from './drawings';
import { Wind } from './metar';

/** Wind and runway: an own drawing, PO-UI has nothing like it. */
@Component({
  selector: 'app-compass',
  template: `
    @let c = drawing();
    <svg viewBox="0 0 220 220" role="img" [attr.aria-label]="c.label">
      @for (tick of c.ticks; track $index) {
        <path class="tick" [class.major]="tick.major" [attr.d]="tick.d" />
      }
      @for (label of c.labels; track label.text) {
        <text class="mark" [attr.x]="label.x" [attr.y]="label.y">{{ label.text }}</text>
      }
      @if (c.runway) {
        <g [attr.transform]="c.runway.rotate">
          <rect x="101" y="56" width="18" height="108" />
          <path class="centre" d="M110 74V140" />
          <text class="mark small" x="110" y="158">{{ c.runway.id }}</text>
        </g>
      }
      @if (c.arrow) {
        <g [attr.transform]="c.arrow">
          <path class="shaft" d="M110 2V36" />
          <path class="head" d="M110 53L99 32H121Z" />
        </g>
      }
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      max-height: 260px;
    }

    .tick {
      stroke: var(--color-cockpit-secondary-text);
    }

    .major {
      stroke-width: 2;
    }

    .mark {
      fill: var(--color-neutral-dark-90);
      font-size: 14px;
      text-anchor: middle;
    }

    .small {
      font-size: 11px;
    }

    rect {
      fill: var(--color-cockpit-draw-deep);
      stroke: var(--color-neutral-dark-90);
    }

    .centre {
      stroke: var(--color-neutral-dark-90);
      stroke-width: 2;
      stroke-dasharray: 8 6;
    }

    .shaft {
      stroke: var(--color-cockpit-value);
      stroke-width: 4;
    }

    .head {
      fill: var(--color-cockpit-value);
    }
  `,
})
export class Compass {
  readonly wind = input.required<Wind | null>();
  readonly course = input.required<number>();
  readonly runway = input.required<string>();

  protected readonly drawing = computed(() => compass(this.wind(), this.course(), this.runway()));
}
