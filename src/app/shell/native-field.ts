import { afterNextRender, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Names the native control inside a PO-UI field that shows no label, and turns
 * spell checking off. po-input, po-select and po-textarea have no input for that.
 */
@Directive({ selector: '[appNativeLabel]' })
export class NativeField {
  readonly appNativeLabel = input.required<string>();

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      const control = host.querySelector('input, select, textarea');
      control?.setAttribute('aria-label', this.appNativeLabel());
      control?.setAttribute('spellcheck', 'false');
    });
  }
}
