import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  contentChild,
  ElementRef,
  inject,
  input,
  output,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { PoModalComponent, PoModalModule } from '@po-ui/ng-components';

/**
 * A window over the page. It opens as soon as it exists, and only then creates its
 * content: po-table stays invisible when it is created out of sight.
 */
@Component({
  selector: 'app-dialog',
  imports: [NgTemplateOutlet, PoModalModule],
  // po-modal only closes on Esc while the focus is inside it, and the focus is lost
  // when the focused button leaves the screen.
  host: { '(window:keydown.escape)': 'close()' },
  template: `
    <!-- po-modal has no dialog role of its own. -->
    <div role="dialog" aria-modal="true" [attr.aria-label]="heading()">
      <po-modal
        #modal
        p-size="lg"
        [p-title]="heading()"
        [p-click-out]="true"
        (p-close)="closed.emit()"
      >
        @if (shown()) {
          <ng-container [ngTemplateOutlet]="content()" />
        }
        <po-modal-footer>
          <div class="actions"><ng-content select="[dialogActions]" /></div>
        </po-modal-footer>
      </po-modal>
    </div>
  `,
  styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      width: 100%;
    }

    .actions ::ng-deep > * {
      display: flex;
      flex: 1 1 150px;
    }

    .actions ::ng-deep button {
      width: 100%;
    }
  `,
})
export class AppDialog {
  readonly heading = input.required<string>();
  readonly closed = output<void>();

  protected readonly content = contentChild.required(TemplateRef);
  protected readonly shown = signal(false);

  private readonly modal = viewChild.required<PoModalComponent>('modal');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const view = inject(ChangeDetectorRef);
    afterNextRender(() => {
      this.modal().open();
      this.shown.set(true);
      // po-modal shows its content without telling Angular.
      view.detectChanges();
      // Runs after po-modal tries to focus. It may pick a hidden element, and then
      // Esc would not reach the window.
      setTimeout(() => this.keepFocusInside());
    });
  }

  private keepFocusInside(): void {
    // A window that scrolls has to be reachable by keyboard, even without controls.
    this.host.querySelector('.po-modal-body')?.setAttribute('tabindex', '0');
    const content = this.host.querySelector<HTMLElement>('.po-modal-content');
    if (content && !content.contains(content.ownerDocument.activeElement)) content.focus();
  }

  /** Closing through po-modal gives focus back to where it was. */
  close(): void {
    this.modal().close();
  }
}
