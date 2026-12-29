import { FIELD_GROUPS, FIELDS, WEIGHT_FIELDS } from '../aircraft/fields.data';
import { PHASES } from '../aircraft/phases.data';
import { EXTRA_QUESTIONS, PROMPT_TEXTS } from '../aircraft/prompt.data';
import { itemName } from '../checklist/progress';
import { FlightState } from '../flight/flight-state';

/** Opens help on an item; the typed question only survives on the same item (AJ-02). */
export function openHelp(state: FlightState, phase: number, item: number): FlightState {
  const same = state.helpFor?.[0] === phase && state.helpFor[1] === item;
  return { ...state, doubt: same ? state.doubt : '', helpFor: [phase, item] };
}

/** AJ-01 and AJ-03 to AJ-06. The captain's name is not part of it (AJ-09). */
export function buildPrompt(state: FlightState): string {
  const [p, i] = state.helpFor!;
  const phase = PHASES[p];
  const item = phase.items[i];
  const near = (index: number) => (phase.items[index] ? itemName(phase.items[index]) : '');
  const doubt = state.doubt.trim();
  const flight = FIELD_GROUPS.flatMap((group) => group.keys)
    .filter((key) => state.data[key])
    .map((key) => {
      const label = FIELDS[key].label.replace(/, °C$/, '');
      const temperature = key === 'topOfClimbOat' ? ' °C' : '';
      const unit = WEIGHT_FIELDS.includes(key) ? ` ${state.unit}` : '';
      return `${label} ${state.data[key]}${temperature}${unit}`;
    })
    .join('; ');
  const context = [
    `Fase: ${phase.title} (${phase.englishName})`,
    `Item: ${itemName(item)}`,
    item.note && `Nota do checklist: ${item.note}`,
    i > 0 && `Item anterior: ${near(i - 1)}`,
    near(i + 1) && `Próximo item: ${near(i + 1)}`,
    flight && `Dados do meu voo: ${flight}`,
  ];
  const answer = [
    PROMPT_TEXTS.answerHeader,
    PROMPT_TEXTS.meaning,
    PROMPT_TEXTS.location,
    /AS (REQUIRED|NEEDED)/.test(item.action)
      ? PROMPT_TEXTS.whenRequired
      : PROMPT_TEXTS.expectedValue,
    PROMPT_TEXTS.mistakes,
    ...EXTRA_QUESTIONS.filter((extra) => extra.pattern.test(itemName(item))).map(
      (extra) => `- ${extra.question}`,
    ),
  ];
  return [
    PROMPT_TEXTS.intro,
    context.filter(Boolean).join('\n'),
    doubt && `Minha dúvida: ${doubt}`,
    answer.join('\n'),
    PROMPT_TEXTS.closing,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function chatLink(prompt: string): string {
  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}
