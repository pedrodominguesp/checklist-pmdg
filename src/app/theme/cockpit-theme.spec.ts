// The HTML is the reference for the dark colours.
import referenceHtml from '../../../737-800.html' with { loader: 'text' };

import { themeTokens } from './cockpit-theme';

function htmlColor(name: string): string {
  const match = new RegExp(`--${name}:(#[0-9a-f]{6})`).exec(referenceHtml);
  if (!match) throw new Error(`Colour --${name} not found in 737-800.html`);
  return match[1];
}

describe('cockpit theme, dark', () => {
  const tokens = themeTokens('dark');
  const onRoot = tokens.onRoot as Record<string, string>;
  const color = tokens.color as Record<string, Record<string, Record<string, string>>>;

  it.each([
    ['--color-cockpit-pending', 'ink'],
    ['--color-cockpit-secondary-text', 'dim'],
    ['--color-cockpit-done', 'ok'],
    ['--color-cockpit-value', 'val'],
    ['--color-cockpit-active', 'act'],
    ['--color-cockpit-caution', 'amb'],
    ['--color-cockpit-limit', 'red'],
    ['--color-page-background-color-page', 'bg'],
  ])('uses in %s the HTML colour --%s', (token, variable) => {
    expect(onRoot[token]).toBe(htmlColor(variable));
  });

  it('paints PO-UI surfaces, borders and text with the HTML colours', () => {
    expect(color['neutral']['light']['00']).toBe(htmlColor('panel'));
    expect(color['neutral']['light']['20']).toBe(htmlColor('line'));
    expect(color['neutral']['dark']['90']).toBe(htmlColor('ink'));
  });

  it('gives PO-UI actions and feedback the colour of each meaning', () => {
    expect(color['brand']['01']['base']).toBe(htmlColor('val'));
    expect(color['feedback']['positive']['base']).toBe(htmlColor('ok'));
    expect(color['feedback']['warning']['base']).toBe(htmlColor('amb'));
    expect(color['feedback']['negative']['base']).toBe(htmlColor('red'));
  });
});
