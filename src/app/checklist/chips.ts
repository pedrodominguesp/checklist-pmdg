import { FIELDS, WEIGHT_FIELDS } from '../aircraft/fields.data';
import { ItemField } from '../aircraft/models';
import { FlightState } from '../flight/flight-state';
import { inThousands } from '../flight-data/weights';

/** The text of one value shown on an item, or '' when it is empty (CK-20). */
function chipText({ key, label }: ItemField, state: FlightState): string {
  const data = state.data;
  switch (key) {
    case 'zfwThousands':
      return inThousands(data, 'zfw');
    case 'reservesThousands':
      return inThousands(data, 'reserves');
    case 'wind':
      return data.windDirection && data.windSpeed
        ? `Vento ${data.windDirection}°/${data.windSpeed} kt`
        : '';
    default: {
      const value = data[key];
      if (!value) return '';
      if (label) return `${label} ${value}`;
      const unit = WEIGHT_FIELDS.includes(key)
        ? ` ${state.unit}`
        : key === 'topOfClimbOat'
          ? ' °C'
          : '';
      return `${FIELDS[key].short} ${value}${unit}`;
    }
  }
}

/** CK-21: with a route filled, origin and destination are not repeated on the item. */
function repeatsRoute(field: ItemField, state: FlightState): boolean {
  return (
    !!state.data.route && !!field.label && (field.key === 'origin' || field.key === 'destination')
  );
}

export function chips(fields: readonly ItemField[] | undefined, state: FlightState): string[] {
  return (fields ?? [])
    .filter((field) => !repeatsRoute(field, state))
    .map((field) => chipText(field, state))
    .filter(Boolean);
}
