import { Service, signal } from '@angular/core';

export type DialogName = 'data' | 'weather' | 'limits' | 'help';

/** Which window is open. Its content only exists while it is open. */
@Service()
export class Dialogs {
  private readonly current = signal<DialogName | null>(null);

  readonly open = this.current.asReadonly();

  show(name: DialogName): void {
    this.current.set(name);
  }

  close(): void {
    this.current.set(null);
  }
}
