import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';

import { ChecklistController } from '../checklist/checklist-controller';
import { FlightStore } from '../flight/flight-store';

import { profileDrawing, profileStops } from './profile-drawing';

/** The animated drawing of the flight: an own component, PO-UI has nothing like it. */
@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  protected readonly controller = inject(ChecklistController);
  private readonly store = inject(FlightStore);
  private readonly size = signal({ width: 0, height: 0 });

  protected readonly drawing = computed(() =>
    profileDrawing(this.store.state(), this.size().width, this.size().height),
  );
  protected readonly stops = computed(() => profileStops(this.store.state()));

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      const measure = () => this.size.set({ width: host.clientWidth, height: host.clientHeight });
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(measure);
      observer.observe(host);
      destroyed.onDestroy(() => observer.disconnect());
    });
  }
}
