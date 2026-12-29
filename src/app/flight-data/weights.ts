import { FIELDS } from '../aircraft/fields.data';
import { FieldKey, WeightLimit } from '../aircraft/models';
import { FlightData, WeightUnit } from '../flight/flight-state';

export const KG_PER_POUND = 0.45359237;

/** DV-03: dot, comma and space separate thousands. NaN when it is not a number. */
export function weight(data: FlightData, key: FieldKey): number {
  const digits = String(data[key] ?? '').replace(/[.,\s]/g, '');
  return /^\d+$/.test(digits) ? +digits : NaN;
}

export function limitOf(row: WeightLimit, unit: WeightUnit): number {
  return unit === 'kg' ? row.kg : row.thousandsOfPounds * 1000;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('pt-BR');
}

/** DV-04: ZFW and RESERVES go to the FMC in thousands, with one decimal. */
export function inThousands(data: FlightData, key: 'zfw' | 'reserves'): string {
  const value = weight(data, key);
  if (isNaN(value)) return '';
  // Reserves round up; ZFW rounds to the nearest.
  const hundreds = key === 'reserves' ? Math.ceil(value / 100) : Math.round(value / 100);
  return `${FIELDS[key].short} ${(hundreds / 10).toFixed(1)}`;
}
