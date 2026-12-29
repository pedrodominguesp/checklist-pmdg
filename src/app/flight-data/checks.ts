import { FIELDS } from '../aircraft/fields.data';
import { WEIGHT_LIMITS } from '../aircraft/limits.data';
import { FieldKey } from '../aircraft/models';
import { FlightData, WeightUnit } from '../flight/flight-state';

import { formatNumber, limitOf, weight } from './weights';
import { landingWind } from './wind';

export interface Warning {
  /** `limit` is red, `caution` is amber. */
  readonly level: 'limit' | 'caution';
  readonly text: string;
}

/** Weights above the maximum by up to this many units are accepted (DV-13). */
const WEIGHT_TOLERANCE = 3;

/** DV-06 to DV-18: warnings only; nothing is ever blocked. */
export function checks(data: FlightData, unit: WeightUnit): Warning[] {
  const warnings: Warning[] = [];
  const limit = (text: string) => warnings.push({ level: 'limit', text });
  const caution = (text: string) => warnings.push({ level: 'caution', text });
  const value = (key: FieldKey) => (data[key] ? +data[key]! : NaN);
  const { v1, v2, squawk, cruiseWind, topOfClimbOat, ilsFrequency } = data;

  if (value('v1') > value('vr') || value('vr') > value('v2') || (v1 && v2 && +v1 > +v2)) {
    limit('Velocidades fora de ordem. O correto é V1 ≤ VR ≤ V2.');
  }
  if (squawk && !/^[0-7]{4}$/.test(squawk.trim())) {
    limit('Squawk inválido. São 4 dígitos, de 0 a 7.');
  }
  if (cruiseWind && !/^(0\d\d|[12]\d\d|3[0-5]\d|360)[°º]?\/\d{1,3}$/.test(cruiseWind)) {
    caution('Vento de cruzeiro fora do formato. Use direção e velocidade, ex.: 260°/054.');
  }
  if (topOfClimbOat && !/^[+-]?\d{1,2}$/.test(topOfClimbOat)) {
    caution('T/C OAT fora do formato. Digite só os graus, ex.: -48.');
  }
  if (ilsFrequency && !(value('ilsFrequency') >= 108.1 && value('ilsFrequency') <= 111.95)) {
    caution('Frequência de ILS fora da faixa de 108.10 a 111.95.');
  }
  for (const row of WEIGHT_LIMITS) {
    if (!data[row.key]) continue;
    const entered = weight(data, row.key);
    const max = limitOf(row, unit);
    const label = FIELDS[row.key].label;
    if (isNaN(entered)) limit(`Peso não reconhecido em "${label}". Digite só números.`);
    else if (entered > max + WEIGHT_TOLERANCE) {
      limit(
        `${label}: ${formatNumber(entered)} ${unit} passa do limite do 737-800 ` +
          `(${formatNumber(max)} ${unit}) em ${formatNumber(entered - max)} ${unit}.`,
      );
    }
  }
  const chain = (['zfw', 'landingWeight', 'takeoffWeight', 'taxiWeight'] as const).filter(
    (key) => !isNaN(weight(data, key)),
  );
  if (chain.some((key, i) => i && weight(data, chain[i - 1]) > weight(data, key))) {
    caution('Pesos fora de ordem. O normal é ZFW < pouso < decolagem < táxi.');
  }
  const wind = landingWind(data);
  if (wind) {
    if (wind.head > 25) {
      limit(`Vento de proa de ${wind.head} kt: acima do limite de autoland (25 kt).`);
    }
    if (wind.head < -15) {
      limit(`Vento de cauda de ${-wind.head} kt: acima do limite de autoland (10 a 15 kt).`);
    } else if (wind.head < -10) {
      caution(`Vento de cauda de ${-wind.head} kt: dentro da faixa limite de 10 a 15 kt.`);
    }
    if (wind.cross > 25) {
      limit(`Vento cruzado de ${wind.cross} kt: acima do limite de autoland (25 kt).`);
    }
  }
  return warnings;
}

/** The warnings the Limits window repeats: weight and wind ones. */
export function limitWarnings(data: FlightData, unit: WeightUnit): Warning[] {
  return checks(data, unit).filter((warning) => /peso|vento|limite/i.test(warning.text));
}

export function dataButtonLabel(warnings: number): string {
  if (!warnings) return 'Dados do voo';
  return `Dados do voo (${warnings} ${warnings > 1 ? 'avisos' : 'aviso'})`;
}
