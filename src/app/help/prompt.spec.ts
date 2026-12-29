import { PHASES } from '../aircraft/phases.data';
import { FlightData, FlightState, INITIAL_STATE } from '../flight/flight-state';
import { toHtmlFields } from '../../testing/html-keys';
import { loadReference } from '../../testing/reference-html';

import { buildPrompt, chatLink, openHelp } from './prompt';

const DATA: FlightData = {
  squawk: '4521',
  topOfClimbOat: '-48',
  zfw: '58000',
  fuel: '9500',
  origin: 'SBSP',
  v1: '138',
  windSpeed: '12',
  route: 'SBSP/17R NIBRU SBRJ/20L',
};

const reference = loadReference();

describe('help prompt', () => {
  it('has the same text as the HTML on all 256 items (AJ-01)', () => {
    let items = 0;
    for (const [data, doubt, unit] of [
      [{}, '', 'kg'],
      [DATA, '  De onde tiro a V2?  ', 'lb'],
    ] as const) {
      Object.assign(reference.get('S'), { fd: toHtmlFields(data), doubt, unit });
      items = 0;
      PHASES.forEach((phase, p) =>
        phase.items.forEach((_, i) => {
          Object.assign(reference.get('S'), { ask: [p, i] });
          const state: FlightState = { ...INITIAL_STATE, data, doubt, unit, helpFor: [p, i] };

          expect(buildPrompt(state), `${p}:${i}`).toBe(reference.get('buildPrompt()'));
          items++;
        }),
      );
    }
    expect(items).toBe(256);
  });

  const prompt = (p: number, i: number, extra: Partial<FlightState> = {}) =>
    buildPrompt({ ...INITIAL_STATE, ...extra, helpFor: [p, i] });

  it('has phase, item, neighbours and flight data (AJ-01)', () => {
    const text = prompt(0, 0, { data: { squawk: '4521' } });

    expect(text).toContain('Fase: Preparação da cabine (COCKPIT PREPARATION)');
    expect(text).toContain('Item: PARKING BRAKE: SET');
    expect(text).toContain('Próximo item: LANDING GEAR LEVER: DOWN');
    expect(text).toContain('Dados do meu voo: Squawk 4521');
    expect(text).not.toContain('Item anterior');
  });

  it('keeps the question only on the same item (AJ-02)', () => {
    const asked = { ...openHelp(INITIAL_STATE, 0, 0), doubt: 'e agora?' };

    expect(openHelp(asked, 0, 0).doubt).toBe('e agora?');
    expect(openHelp(asked, 0, 1).doubt).toBe('');
  });

  it('asks for a short answer in Portuguese and forbids inventing numbers (AJ-03, AJ-04)', () => {
    const text = prompt(0, 0);

    expect(text).toContain('Responda em português, de forma curta e prática:');
    expect(text).toContain('Não invente números: diga de onde vem cada valor');
  });

  it('adds questions for specific terms and asks when on AS REQUIRED items (AJ-05, AJ-06)', () => {
    const irs = PHASES[0].items.findIndex((item) => item.name === 'IRS MODE SELECTORS');
    const lights = PHASES[0].items.findIndex((item) => item.action === 'AS REQUIRED');

    expect(prompt(0, irs)).toContain('Explique o alinhamento');
    expect(prompt(0, irs)).toContain('Qual valor, posição ou indicação');
    expect(prompt(0, lights)).toContain('Em quais situações é necessário');
  });

  it('puts the prompt on the chat link and leaves the captain out (AJ-07, AJ-09)', () => {
    const text = prompt(0, 0, { plan: { runways: {}, eta: null } });

    expect(chatLink(text)).toBe(`https://chatgpt.com/?q=${encodeURIComponent(text)}`);
    expect(text).not.toContain('PILOTO');
  });
});
