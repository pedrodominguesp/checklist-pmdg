import { HTML_EVENTS, HTML_FIELD_KEYS } from '../../testing/html-keys';
import { loadReference } from '../../testing/reference-html';

import { FIELD_GROUPS, FIELDS, WEIGHT_FIELDS } from './fields.data';
import { AUTOLAND_LIMITS, FLAP_SPEEDS, WEIGHT_LIMITS } from './limits.data';
import { FlapSpeed, ItemField } from './models';
import { PHASES } from './phases.data';
import { APPROACH_PHASE, GO_AROUND_PHASE, LAST_PHASE } from './positions';
import { PHASE_ALTITUDES } from './profile.data';
import { EXTRA_QUESTIONS, PROMPT_TEXTS } from './prompt.data';
import { SPEECH_RULES } from './speech.data';

/* eslint-disable @typescript-eslint/no-explicit-any */
const reference = loadReference();

function htmlField(field: ItemField): string {
  const computed: Record<string, string> = {
    zfwThousands: 'zfwk',
    reservesThousands: 'resvk',
    wind: 'wind',
  };
  const name =
    computed[field.key] ??
    Object.keys(HTML_FIELD_KEYS).find((key) => HTML_FIELD_KEYS[key] === field.key)!;
  return field.label ? `${name}=${field.label}` : name;
}

describe('737-800 data generated from the HTML (DÚVIDA-006)', () => {
  it('has the same phases, items and headings', () => {
    const data = reference.get<any[]>('DATA');

    expect(PHASES).toHaveLength(data.length);
    PHASES.forEach((phase, index) => {
      const source = data[index];
      expect([phase.id, phase.title, phase.englishName, !!phase.canRestart]).toEqual([
        source.id,
        source.title,
        source.en,
        !!source.restart,
      ]);
      expect({ ...phase.headings }).toEqual({ ...source.heads });
      expect(
        phase.items.map((item) => [
          item.name,
          item.action,
          item.tip,
          item.note,
          item.fields?.map(htmlField),
          item.event && HTML_EVENTS[item.event],
        ]),
      ).toEqual(source.items.map((x: any[]) => [x[0], x[1], x[2], x[3]?.n, x[3]?.f, x[3]?.t]));
    });
  });

  it('has the same fields, groups and weight fields', () => {
    const fields = reference.get<Record<string, any[]>>('F');

    for (const [htmlKey, [label, short, example]] of Object.entries(fields)) {
      const field = FIELDS[HTML_FIELD_KEYS[htmlKey]];
      expect([field.label, field.short, field.options ?? field.example]).toEqual([
        label,
        short,
        example,
      ]);
    }
    expect(Object.keys(FIELDS)).toHaveLength(Object.keys(fields).length);
    expect(FIELD_GROUPS.map((group) => [group.title, group.keys])).toEqual(
      reference
        .get<[string, string[]][]>('GROUPS')
        .map(([title, keys]) => [title, keys.map((key) => HTML_FIELD_KEYS[key])]),
    );
    expect(WEIGHT_FIELDS).toEqual(
      reference.get<string[]>('HEAVY').map((key) => HTML_FIELD_KEYS[key]),
    );
  });

  it('has the same limits and flap speeds', () => {
    expect(
      WEIGHT_LIMITS.map((l) => [l.name, l.englishName, l.key, [l.kg, l.thousandsOfPounds]]),
    ).toEqual(
      reference
        .get<any[]>('WEIGHTS')
        .map(([name, english, key, row]) => [name, english, HTML_FIELD_KEYS[key], row]),
    );
    expect(AUTOLAND_LIMITS.map((l) => [l.name, l.value])).toEqual(reference.get('AUTOLAND'));
    expect(FLAP_SPEEDS.map((f: FlapSpeed) => [f.position, f.use, f.maxSpeed, f.autoland])).toEqual(
      reference.get<any[]>('FLAPS').map(([p, u, v, a]) => [p, u, v, !!a]),
    );
  });

  it('has the same profile, special positions, pronunciation and prompt texts', () => {
    expect(PHASE_ALTITUDES).toEqual(reference.get('ALT'));
    expect([LAST_PHASE, GO_AROUND_PHASE, APPROACH_PHASE]).toEqual(reference.get('[LAST,GA,APP]'));

    const rules = reference.get<[RegExp, unknown][]>('SAY');
    expect(SPEECH_RULES.map(([pattern]) => String(pattern))).toEqual(
      rules.map(([pattern]) => String(pattern)),
    );
    SPEECH_RULES.forEach(([, replacement], index) => {
      if (typeof replacement === 'string') expect(replacement).toBe(rules[index][1]);
      else expect(replacement('APU')).toBe((rules[index][1] as (m: string) => string)('APU'));
    });

    expect(EXTRA_QUESTIONS.map((e) => [String(e.pattern), e.question])).toEqual(
      reference.get<[RegExp, string][]>('EXTRA').map(([p, q]) => [String(p), q]),
    );
    const source = reference.get<string>('buildPrompt.toString()');
    for (const text of Object.values(PROMPT_TEXTS)) expect(source).toContain(text);
  });
});
