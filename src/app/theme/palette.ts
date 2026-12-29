/**
 * The single source of the cockpit colours.
 * Dark values are the CSS variables of 737-800.html; light values are listed in the
 * design of the `criar-base-angular` change (DÚVIDA-020).
 */
export const COCKPIT_PALETTE = {
  dark: {
    background: '#14191c',
    panel: '#1d2428',
    line: '#364046',
    pending: '#f3f6f6',
    secondaryText: '#a9b5ba',
    done: '#5fdc7c',
    value: '#6fdcf2',
    active: '#ff6be0',
    caution: '#ffc247',
    limit: '#ff8078',
  },
  light: {
    background: '#eef2f4',
    panel: '#ffffff',
    line: '#cbd5d9',
    pending: '#14191c',
    secondaryText: '#4a5960',
    done: '#0f6b2f',
    value: '#00607a',
    active: '#a3128a',
    caution: '#7d4e00',
    limit: '#b3261e',
  },
} as const;
