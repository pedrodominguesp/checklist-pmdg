import { Component, computed, DOCUMENT, ElementRef, inject, linkedSignal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { PoButtonModule, PoFieldModule, PoLinkModule } from '@po-ui/ng-components';

import { PHASES } from '../aircraft/phases.data';
import { itemName } from '../checklist/progress';
import { FlightStore } from '../flight/flight-store';
import { AppDialog } from '../shell/app-dialog';
import { Dialogs } from '../shell/dialogs';

import { buildPrompt, chatLink } from './prompt';

const COPIED = 'Copiado. Cole no ChatGPT com Ctrl+V.';
const NOT_COPIED = 'Não foi possível copiar sozinho. O texto está selecionado: use Ctrl+C.';

/** AJ-01 to AJ-09: a ready prompt about one item, to paste into ChatGPT. */
@Component({
  selector: 'app-help-window',
  imports: [AppDialog, FormField, PoButtonModule, PoFieldModule, PoLinkModule],
  templateUrl: './help-window.html',
  styleUrl: './help-window.css',
})
export class HelpWindow {
  protected readonly dialogs = inject(Dialogs);
  private readonly store = inject(FlightStore);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private readonly asked = this.store.state().helpFor!;
  protected readonly title = itemName(PHASES[this.asked[0]].items[this.asked[1]]);
  protected readonly subtitle = PHASES[this.asked[0]].title;

  protected readonly doubt = form(linkedSignal(() => this.store.state().doubt));
  protected readonly prompt = computed(() => buildPrompt(this.store.state()));
  protected readonly shownPrompt = form(linkedSignal(() => this.prompt()));
  protected readonly link = computed(() => chatLink(this.prompt()));
  /** A new prompt forgets the confirmation of the previous copy. */
  protected readonly message = linkedSignal({ source: this.prompt, computation: () => '' });

  protected type(value: unknown): void {
    const doubt = String(value ?? '');
    if (doubt !== this.store.state().doubt) {
      this.store.update((state) => ({ ...state, doubt }));
    }
  }

  protected async copy(): Promise<void> {
    let copied: boolean;
    try {
      await this.document.defaultView!.navigator.clipboard.writeText(this.prompt());
      copied = true;
    } catch {
      const field = this.host.querySelector('textarea');
      field?.focus();
      field?.select();
      try {
        copied = this.document.execCommand('copy');
      } catch {
        copied = false;
      }
    }
    this.message.set(copied ? COPIED : NOT_COPIED);
  }
}
