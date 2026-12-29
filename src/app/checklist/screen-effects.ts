import { afterNextRender, DOCUMENT, inject, Injector, Service } from '@angular/core';

/** Focus and scroll after an action, once the screen shows its result. */
@Service()
export class ScreenEffects {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  private afterRender(effect: () => void): void {
    afterNextRender(effect, { injector: this.injector });
  }

  private find(selector: string): HTMLElement | null {
    return this.document.querySelector<HTMLElement>(selector);
  }

  /** Focus goes to the current item, or to the main button on a complete phase. */
  focusCurrent(complete: boolean): void {
    this.afterRender(() => {
      const current = this.find('[data-checklist] .row.current');
      const target = complete ? this.find('[data-main-button] button') : current;
      target?.focus({ preventScroll: true });
      current?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  /** Brings the phase title into view: always, or only when it was left above. */
  showPhaseTitle(always: boolean): void {
    this.afterRender(() => {
      const head = this.find('[data-phase-head]');
      if (head && (always || head.getBoundingClientRect().top < 0)) head.scrollIntoView?.();
    });
  }
}
