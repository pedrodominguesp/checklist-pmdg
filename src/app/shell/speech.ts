import { DOCUMENT, inject, Service } from '@angular/core';

import { PHASES } from '../aircraft/phases.data';
import { SPEECH_RULES } from '../aircraft/speech.data';
import { isComplete } from '../checklist/progress';
import { FlightState } from '../flight/flight-state';

/** IF-14 and IF-15: what is read aloud for the current item. */
export function spokenText(state: FlightState): string {
  const phase = PHASES[state.phase];
  const item = phase.items[state.item];
  let text = isComplete(state, state.phase)
    ? `${phase.englishName} checklist complete`
    : item.name + (item.action ? `, ${item.action}` : '');
  for (const [pattern, replacement] of SPEECH_RULES) {
    text = text.replace(pattern, replacement as string);
  }
  return text.replace(/[A-Z]{2,}/g, (word) => word.toLowerCase());
}

@Service()
export class Speech {
  private readonly window = inject(DOCUMENT).defaultView!;

  /** IF-16: without support, the Voice control is not shown. */
  readonly supported = 'speechSynthesis' in this.window;

  speak(state: FlightState): void {
    if (!this.supported) return;
    this.window.speechSynthesis.cancel();
    if (!state.voice) return;
    const utterance = new this.window.SpeechSynthesisUtterance(spokenText(state));
    utterance.lang = 'en-US';
    this.window.speechSynthesis.speak(utterance);
  }
}
