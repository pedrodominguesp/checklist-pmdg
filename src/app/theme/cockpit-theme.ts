import { PoTheme, PoThemeA11yEnum, PoThemeTokens } from '@po-ui/ng-components';

import { COCKPIT_DRAWING, COCKPIT_PALETTE } from './palette';

export type ThemeMode = keyof typeof COCKPIT_PALETTE;

/** Tints around a base colour, from the closest to the background to the closest to the text. */
interface Scale {
  lightest: string;
  lighter: string;
  light: string;
  base: string;
  dark: string;
  darker: string;
  darkest: string;
}

interface Scales {
  brand: Scale;
  done: Scale;
  caution: Scale;
  limit: Scale;
}

function scale(
  base: string,
  [lightest, lighter, light, dark, darker, darkest]: readonly string[],
): Scale {
  return { lightest, lighter, light, base, dark, darker, darkest };
}

const dark = COCKPIT_PALETTE.dark;
const light = COCKPIT_PALETTE.light;

const SCALES: Record<ThemeMode, Scales> = {
  dark: {
    brand: scale(dark.value, ['#16303a', '#1c414d', '#2c6a7a', '#93e5f6', '#b7eef9', '#dcf7fc']),
    done: scale(dark.done, ['#173022', '#1e4330', '#2f6f46', '#85e59c', '#aeeebd', '#d7f7de']),
    caution: scale(dark.caution, [
      '#33290f',
      '#4a3a12',
      '#7d611c',
      '#ffd075',
      '#ffdfa3',
      '#ffefd1',
    ]),
    limit: scale(dark.limit, ['#3a1d1c', '#552523', '#8a3a36', '#ff9d97', '#ffbab6', '#ffdcda']),
  },
  light: {
    brand: scale(light.value, ['#e6f4f8', '#c5e6ee', '#5aa7bd', '#004d62', '#003a4a', '#002631']),
    done: scale(light.done, ['#e4f4e9', '#bfe5cb', '#5fae7a', '#0b5725', '#08431c', '#052d13']),
    caution: scale(light.caution, [
      '#fbf0d9',
      '#f3dca8',
      '#bf9040',
      '#663f00',
      '#4f3100',
      '#362100',
    ]),
    limit: scale(light.limit, ['#fbe9e8', '#f3c3c0', '#d9746e', '#931f18', '#721812', '#4f100c']),
  },
};

/** PO-UI neutral ramp: `light.00` is the component surface and `dark.90` the main text. */
const NEUTRALS = {
  dark: {
    light: { '00': dark.panel, '05': '#232b30', '10': '#2b343a', '20': dark.line, '30': '#4a565d' },
    mid: { '40': '#7d8b91', '60': dark.secondaryText },
    dark: { '70': '#c3cdd1', '80': '#dbe2e4', '90': dark.pending, '95': '#ffffff' },
  },
  light: {
    light: {
      '00': light.panel,
      '05': light.background,
      '10': '#e1e7ea',
      '20': light.line,
      '30': '#a9b6bc',
    },
    mid: { '40': '#6b7b83', '60': light.secondaryText },
    dark: { '70': '#3b484e', '80': '#29333a', '90': light.pending, '95': '#0b0e10' },
  },
} as const;

const FONT = "'B612', Verdana, sans-serif";

/** `skyTop` becomes `--color-cockpit-draw-sky-top`. */
function drawingTokens(mode: ThemeMode): Record<string, string> {
  return Object.fromEntries(
    Object.entries(COCKPIT_DRAWING[mode]).map(([name, color]) => [
      `--color-cockpit-draw-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`,
      color,
    ]),
  );
}

export function themeTokens(mode: ThemeMode): PoThemeTokens {
  const palette = COCKPIT_PALETTE[mode];
  const { brand, done, caution, limit } = SCALES[mode];

  return {
    color: {
      // The three PO-UI brand slots share one scale, so no component picks a colour
      // whose meaning was not defined (e.g. magenta outside the active phase).
      brand: { '01': brand, '02': brand, '03': brand },
      action: {
        default: 'var(--color-brand-01-base)',
        hover: 'var(--color-brand-01-dark)',
        pressed: 'var(--color-brand-01-darker)',
        disabled: 'var(--color-neutral-mid-40)',
        focus: 'var(--color-brand-01-darkest)',
      },
      neutral: NEUTRALS[mode],
      feedback: { positive: done, info: brand, warning: caution, negative: limit },
    },
    // The default dark overlay is lighter than the page and would wash it out behind a modal.
    perComponent:
      mode === 'dark' ? { 'po-modal': { '--color-overlay': palette.background } } : undefined,
    onRoot: {
      'color-scheme': mode,
      '--color-page-background-color-page': palette.background,
      '--font-family-theme': FONT,
      '--font-family-theme-bold': FONT,
      '--font-family-theme-extra-light': FONT,
      '--font-family-heading': FONT,
      // Squarer cockpit corners instead of the default pill shapes.
      '--border-radius-pill': '6px',
      '--border-radius-xxl': '6px',
      '--border-radius-xl': '8px',
      // Meaning tokens used by the application's own components.
      '--color-cockpit-pending': palette.pending,
      '--color-cockpit-done': palette.done,
      '--color-cockpit-value': palette.value,
      '--color-cockpit-active': palette.active,
      '--color-cockpit-caution': palette.caution,
      '--color-cockpit-limit': palette.limit,
      '--color-cockpit-secondary-text': palette.secondaryText,
      ...drawingTokens(mode),
    },
  } as PoThemeTokens;
}

/** A new object on every call, because `PoThemeService.setTheme` mutates what it receives. */
export function createCockpitTheme(): PoTheme {
  return {
    name: 'cockpit',
    type: {
      dark: themeTokens('dark'),
      light: themeTokens('light'),
      a11y: PoThemeA11yEnum.AA,
    },
  };
}
