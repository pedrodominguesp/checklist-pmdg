// The values of "Dados do voo" as the form holds them: text for every field.
import { FIELD_GROUPS, FIELDS } from '../aircraft/fields.data';
import { FieldKey } from '../aircraft/models';
import { FlightData } from '../flight/flight-state';

export type FieldTexts = Record<FieldKey, string>;

/** The value of 'Escolher': po-select ignores the choice of an empty one. */
export const UNCHOSEN = '-';

const KEYS = FIELD_GROUPS.flatMap((group) => group.keys);

/** What was typed stays as it is while it says the same as the saved value. */
export function fieldTexts(data: FlightData, previous?: FieldTexts): FieldTexts {
  return Object.fromEntries(
    KEYS.map((key) => {
      const saved = data[key] ?? (FIELDS[key].options ? UNCHOSEN : '');
      const typed = previous?.[key];
      return [key, typed !== undefined && typed.trim() === saved ? typed : saved];
    }),
  ) as FieldTexts;
}
