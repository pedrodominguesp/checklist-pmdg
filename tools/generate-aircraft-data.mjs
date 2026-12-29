// Generates src/app/aircraft/*.data.ts from 737-800.html, so that no 737 data is typed by hand.
// Run: node tools/generate-aircraft-data.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src/app/aircraft');
const html = readFileSync(join(root, '737-800.html'), 'utf8').replace(/\r\n/g, '\n');

/** The source between two markers of the HTML script. */
function slice(from, to) {
  const start = html.indexOf(from);
  const end = html.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`Marker not found: ${from} / ${to}`);
  return html.slice(start, end);
}

const source = [
  slice('const DATA=[', 'const KEY='),
  slice('const SAY=[', 'function speak()'),
  slice('const EXTRA=[', 'function buildPrompt()'),
  '({DATA,AUTOLAND,WEIGHTS,FLAPS,F,GROUPS,HEAVY,ALT,SAY,EXTRA})',
].join('\n');
const data = vm.runInNewContext(source, {});

/** Keys of "Dados do voo": HTML name → name used in the code (DÚVIDA-017). */
const KEYS = {
  rota: 'route',
  crzw: 'cruiseWind',
  oat: 'topOfClimbOat',
  dep: 'origin',
  arr: 'destination',
  rwy: 'departureRunway',
  sid: 'sid',
  sqk: 'squawk',
  qnh: 'originQnh',
  ialt: 'initialAltitude',
  crz: 'cruiseAltitude',
  altn: 'alternate',
  cs: 'flightNumber',
  ci: 'costIndex',
  ta: 'transitionAltitude',
  tl: 'transitionLevel',
  com: 'comFrequencies',
  tofl: 'takeoffFlaps',
  trim: 'trim',
  v1: 'v1',
  vr: 'vr',
  v2: 'v2',
  elev: 'destinationElevation',
  dalt: 'descentAltitude',
  arw: 'arrivalRunway',
  aqnh: 'destinationQnh',
  wdir: 'windDirection',
  wspd: 'windSpeed',
  ils: 'ilsFrequency',
  crs: 'ilsCourse',
  min: 'minimums',
  vref: 'vref',
  lfl: 'landingFlaps',
  ab: 'autobrake',
  gaalt: 'goAroundAltitude',
  fuel: 'fuel',
  resv: 'reserves',
  zfw: 'zfw',
  tw: 'taxiWeight',
  tow: 'takeoffWeight',
  lw: 'landingWeight',
};
/** Item fields that are computed from others instead of typed. */
const COMPUTED = { zfwk: 'zfwThousands', resvk: 'reservesThousands', wind: 'wind' };
const EVENTS = {
  'Calços fora': 'offBlocks',
  Decolagem: 'takeoff',
  Pouso: 'landing',
  Calços: 'onBlocks',
};

function key(htmlKey) {
  const name = KEYS[htmlKey] ?? COMPUTED[htmlKey];
  if (!name) throw new Error(`Unknown field key: ${htmlKey}`);
  return name;
}

function item([name, action, tip, options = {}]) {
  const result = { name, action, tip };
  if (options.n) result.note = options.n;
  if (options.f) {
    result.fields = options.f.map((spec) => {
      const [htmlKey, label] = spec.split('=');
      return label ? { key: key(htmlKey), label } : { key: key(htmlKey) };
    });
  }
  if (options.t) {
    if (!EVENTS[options.t]) throw new Error(`Unknown event: ${options.t}`);
    result.event = EVENTS[options.t];
  }
  return result;
}

// Same split the HTML does: '#…' and '~…' are headings attached to the item that follows.
function phase(source) {
  const headings = {};
  const items = [];
  let heading = null;
  for (const entry of source.items) {
    if (typeof entry === 'string') {
      heading = entry;
      continue;
    }
    if (heading) headings[items.length] = heading;
    heading = null;
    items.push(item(entry));
  }
  const result = { id: source.id, title: source.title, englishName: source.en, items, headings };
  if (source.restart) result.canRestart = true;
  return result;
}

const fieldDefinitions = Object.fromEntries(
  Object.entries(data.F).map(([htmlKey, [label, short, example]]) => [
    key(htmlKey),
    Array.isArray(example) ? { label, short, options: example } : { label, short, example },
  ]),
);

/** The literal texts of the help prompt, read from the source of buildPrompt. */
function promptTexts() {
  const body = slice('function buildPrompt()', 'function fillPrompt()');
  const grab = (pattern) => {
    const match = pattern.exec(body);
    if (!match) throw new Error(`Prompt text not found: ${pattern}`);
    return match[1];
  };
  return {
    intro: grab(/`(Você é [^`]*)`/),
    answerHeader: grab(/\['(Responda [^']*)'/),
    meaning: grab(/'(- O que [^']*)'/),
    location: grab(/'(- Onde [^']*)'/),
    whenRequired: grab(/\?'(- Em quais [^']*)'/),
    expectedValue: grab(/:'(- Qual valor[^']*)'/),
    mistakes: grab(/'(- Erros comuns[^']*)'/),
    closing: grab(/'(Se faltar [^']*)'/),
  };
}

const header = `// Generated from 737-800.html by tools/generate-aircraft-data.mjs. Do not edit.\n`;
const json = (value) => JSON.stringify(value, null, 2);
const regex = (value) => `/${value.source}/${value.flags}`;
const files = {};

const phases = data.DATA.map(phase);
files['phases.data.ts'] = `import { Phase } from './models';

/** The 15 phases in order, followed by the go-around list. */
export const PHASES: readonly Phase[] = ${json(phases)};
`;

files['fields.data.ts'] = `import { FieldDefinition, FieldGroup, FieldKey } from './models';

export const FIELDS: Readonly<Record<FieldKey, FieldDefinition>> = ${json(fieldDefinitions)};

export const FIELD_GROUPS: readonly FieldGroup[] = ${json(
  data.GROUPS.map(([title, keys]) => ({ title, keys: keys.map(key) })),
)};

/** Fields measured in the chosen weight unit. */
export const WEIGHT_FIELDS: readonly FieldKey[] = ${json(data.HEAVY.map(key))};
`;

files['limits.data.ts'] = `import { AutolandLimit, FlapSpeed, WeightLimit } from './models';

export const WEIGHT_LIMITS: readonly WeightLimit[] = ${json(
  data.WEIGHTS.map(([name, englishName, htmlKey, [kg, thousandsOfPounds]]) => ({
    name,
    englishName,
    key: key(htmlKey),
    kg,
    thousandsOfPounds,
  })),
)};

export const AUTOLAND_LIMITS: readonly AutolandLimit[] = ${json(
  data.AUTOLAND.map(([name, value]) => ({ name, value })),
)};

export const FLAP_SPEEDS: readonly FlapSpeed[] = ${json(
  data.FLAPS.map(([position, use, maxSpeed, autoland]) => ({
    position,
    use,
    maxSpeed,
    autoland: !!autoland,
  })),
)};
`;

files['profile.data.ts'] =
  `/** Height of each phase in the flight profile drawing, from 0 (ground) to 1 (cruise). */
export const PHASE_ALTITUDES: readonly number[] = ${json(data.ALT)};
`;

const spoken = data.SAY.map(([pattern, replacement]) => {
  // The only function in the HTML list spells the matched acronym letter by letter.
  const value = typeof replacement === 'function' ? 'spellOut' : JSON.stringify(replacement);
  return `  [${regex(pattern)}, ${value}],`;
}).join('\n');
files['speech.data.ts'] = `import { SpeechRule } from './models';

const spellOut = (match: string): string => match.split('').join(' ');

/** Applied in order to the text read aloud. */
export const SPEECH_RULES: readonly SpeechRule[] = [
${spoken}
];
`;

const extras = data.EXTRA.map(
  ([pattern, question]) =>
    `  { pattern: ${regex(pattern)}, question: ${JSON.stringify(question)} },`,
).join('\n');
files['prompt.data.ts'] = `import { ExtraQuestion } from './models';

export const PROMPT_TEXTS = ${json(promptTexts())};

export const EXTRA_QUESTIONS: readonly ExtraQuestion[] = [
${extras}
];
`;

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(out, name), header + content);
}
execFileSync(
  process.execPath,
  [join(root, 'node_modules/prettier/bin/prettier.cjs'), '--write', join(out, '*.data.ts')],
  { stdio: 'inherit', cwd: root },
);
