// Reads a METAR, or a group of a TAF. What is not decoded here stays only in the original text.
import { formatNumber } from '../flight-data/weights';

export interface Wind {
  /** Null when variable. */
  readonly direction: number | null;
  readonly speed: number;
  readonly gust: number;
  vary?: [string, string];
}

export interface Cloud {
  readonly cover: 'FEW' | 'SCT' | 'BKN' | 'OVC' | 'VV';
  readonly feet: number | null;
  readonly type: string;
}

export type Category = '' | 'VFR' | 'MVFR' | 'IFR' | 'LIFR';

export interface Metar {
  raw: string;
  wind: Wind | null;
  /** Metres. */
  visibility: number | null;
  /** Visibility as written, when in statute miles. */
  statuteMiles?: string;
  clouds: Cloud[];
  weather: string[];
  temperature: number | null;
  dewPoint: number | null;
  qnh: string;
  hectopascals: number | null;
  inches?: boolean;
  cavok?: boolean;
  clear?: boolean;
  observedAt?: number;
  /** Lowest broken, overcast or vertical visibility layer, in feet. */
  ceiling: number | null;
  category: Category;
}

const PHENOMENA: Readonly<Record<string, string>> = {
  DZ: 'garoa',
  RA: 'chuva',
  SN: 'neve',
  SG: 'grãos de neve',
  PL: 'pelotas de gelo',
  GR: 'granizo',
  GS: 'granizo pequeno',
  IC: 'cristais de gelo',
  UP: 'precipitação desconhecida',
  BR: 'névoa úmida',
  FG: 'nevoeiro',
  FU: 'fumaça',
  HZ: 'névoa seca',
  DU: 'poeira',
  SA: 'areia',
  VA: 'cinza vulcânica',
  SQ: 'rajada súbita',
  PO: 'redemoinhos',
  FC: 'tornado ou tromba',
  SS: 'tempestade de areia',
  DS: 'tempestade de poeira',
};

const DESCRIPTORS: Readonly<Record<string, string>> = {
  TS: 'trovoada',
  SH: 'pancadas',
  FZ: 'congelante',
  MI: 'baixo',
  BC: 'em bancos',
  PR: 'parcial',
  DR: 'soprada baixa',
  BL: 'soprada',
};

const COVER: Readonly<Record<Cloud['cover'], string>> = {
  FEW: 'Poucas',
  SCT: 'Esparsas',
  BKN: 'Nublado',
  OVC: 'Encoberto',
  VV: 'Visibilidade vertical',
};

const INTENSITY: Readonly<Record<string, string>> = {
  '+': ' forte',
  '-': ' leve',
  VC: ' nas proximidades',
};

/** A present weather group in Portuguese, or ''. */
export function describeWeather(group: string): string {
  const match = group.match(
    /^([+-]|VC)?(MI|BC|PR|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|PL|GR|GS|IC|UP|BR|FG|FU|HZ|DU|SA|VA|SQ|PO|FC|SS|DS)*)$/,
  );
  if (!match || !(match[2] || match[3])) return '';
  const what = (match[3].match(/../g) ?? []).map((code) => PHENOMENA[code]).join(' e ');
  const descriptor = DESCRIPTORS[match[2]];
  const text = !descriptor
    ? what
    : !what
      ? descriptor
      : match[2] === 'TS'
        ? `trovoada com ${what}`
        : match[2] === 'SH'
          ? `pancadas de ${what}`
          : `${what} ${descriptor}`;
  return text + (INTENSITY[match[1]] ?? '');
}

const KNOTS: Readonly<Record<string, number>> = { KT: 1, MPS: 1.94384, KMH: 0.539957 };

const signed = (text: string) => (text[0] === 'M' ? -text.slice(1) : +text);

/** The time of a `ddhhmmZ` group, in the current month or the previous one. */
function observationTime(day: number, hour: number, minute: number): number {
  const now = new Date();
  const time = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), day, hour, minute);
  return time - now.getTime() > 432e5
    ? Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, day, hour, minute)
    : time;
}

/** MT-09 to MT-11: the worse of ceiling and visibility; none without visibility. */
function categoryOf(visibility: number | null, ceiling: number | null): Category {
  if (visibility === null) return '';
  const miles = visibility / 1609.34;
  const feet = ceiling ?? 1e9;
  if (miles < 1 || feet < 500) return 'LIFR';
  if (miles < 3 || feet < 1000) return 'IFR';
  if (miles <= 5 || feet <= 3000) return 'MVFR';
  return 'VFR';
}

export function parseMetar(raw: string): Metar {
  const report: Metar = {
    raw: raw.replace(/=\s*$/, '').trim(),
    wind: null,
    visibility: null,
    clouds: [],
    weather: [],
    temperature: null,
    dewPoint: null,
    qnh: '',
    hectopascals: null,
    ceiling: null,
    category: '',
  };
  const groups = report.raw
    .replace(/\b(\d) (\d\/\d)SM/, '$1_$2SM')
    .split(/\s(?:RMK|NOSIG|BECMG|TEMPO)\b/)[0]
    .split(/\s+/);
  for (const group of groups) {
    let m: RegExpMatchArray | null;
    if ((m = group.match(/^(\d{2})(\d{2})(\d{2})Z$/))) {
      report.observedAt ??= observationTime(+m[1], +m[2], +m[3]);
    } else if ((m = group.match(/^(VRB|\d{3})P?(\d{2,3})(?:GP?(\d{2,3}))?(KT|MPS|KMH)$/))) {
      const factor = KNOTS[m[4]];
      report.wind = {
        direction: m[1] === 'VRB' ? null : +m[1],
        speed: Math.round(+m[2] * factor),
        gust: m[3] ? Math.round(+m[3] * factor) : 0,
      };
    } else if ((m = group.match(/^(\d{3})V(\d{3})$/))) {
      if (report.wind) report.wind.vary = [m[1], m[2]];
    } else if (group === 'CAVOK') {
      report.visibility = 9999;
      report.cavok = true;
    } else if ((m = group.match(/^(\d{4})(NDV)?$/))) {
      report.visibility ??= +m[1];
    } else if ((m = group.match(/^([PM])?(?:(\d+)_)?(\d+)(?:\/(\d+))?SM$/))) {
      report.visibility ??= ((+m[2] || 0) + +m[3] / (+m[4] || 1)) * 1609.34;
      const bound = m[1] === 'P' ? 'mais de ' : m[1] === 'M' ? 'menos de ' : '';
      const whole = m[2] ? `${m[2]} ` : '';
      report.statuteMiles = `${bound}${whole}${m[3]}${m[4] ? `/${m[4]}` : ''} SM`;
    } else if ((m = group.match(/^(FEW|SCT|BKN|OVC|VV)(\d{3}|\/\/\/)(CB|TCU)?/))) {
      report.clouds.push({
        cover: m[1] as Cloud['cover'],
        feet: m[2] === '///' ? null : +m[2] * 100,
        type: m[3] ?? '',
      });
    } else if (/^(NSC|NCD|SKC|CLR)$/.test(group)) {
      report.clear = true;
    } else if ((m = group.match(/^(M?\d{2})\/(M?\d{2})?$/))) {
      report.temperature = signed(m[1]);
      report.dewPoint = m[2] ? signed(m[2]) : null;
    } else if ((m = group.match(/^Q(\d{4})$/))) {
      report.hectopascals = +m[1];
      report.qnh = String(report.hectopascals);
    } else if ((m = group.match(/^A(\d{4})$/))) {
      // MT-07: inches of mercury, converted to hectopascals as well.
      if (!report.qnh) {
        report.qnh = (+m[1] / 100).toFixed(2);
        report.hectopascals = Math.round((+m[1] / 100) * 33.8639);
        report.inches = true;
      }
    } else {
      const text = describeWeather(group);
      if (text) report.weather.push(text);
    }
  }
  const ceilings = report.clouds
    .filter((cloud) => /BKN|OVC|VV/.test(cloud.cover) && cloud.feet !== null)
    .map((cloud) => cloud.feet!);
  report.ceiling = ceilings.length ? Math.min(...ceilings) : null;
  report.category = categoryOf(report.visibility, report.ceiling);
  return report;
}

export function visibilityText(report: Metar): string {
  const metres = report.visibility;
  if (metres === null) return 'Sem dado';
  if (report.statuteMiles) return report.statuteMiles;
  if (metres >= 9999) return '10 km ou mais';
  return metres >= 5000
    ? `${(metres / 1000).toLocaleString('pt-BR')} km`
    : `${formatNumber(metres)} m`;
}

export function windText(wind: Wind | null): string {
  if (!wind) return 'Sem dado';
  if (!wind.speed) return 'Calmo';
  const from = wind.direction === null ? 'Variável' : `${String(wind.direction).padStart(3, '0')}°`;
  return `${from} ${wind.speed} kt${wind.gust ? `, rajada ${wind.gust}` : ''}`;
}

export function cloudText(cloud: Cloud): string {
  const height = cloud.feet === null ? '(altura sem dado)' : `a ${formatNumber(cloud.feet)} ft`;
  return `${COVER[cloud.cover]} ${height}${cloud.type ? ` (${cloud.type})` : ''}`;
}
