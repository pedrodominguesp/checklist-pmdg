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

/**
 * Colours of the drawings and of the surfaces PO-UI has no token for. Dark values are
 * those written in 737-800.html; light values were chosen for the light theme.
 */
export const COCKPIT_DRAWING = {
  dark: {
    skyTop: '#1c4d6c',
    skyMiddle: '#5d8798',
    skyBottom: '#efb48d',
    sun: '#ffe3bd',
    farHill: '#88909a',
    nearHill: '#4c626d',
    ground: '#2a3a40',
    runway: '#161c1f',
    runwayLine: '#dfe6e6',
    path: '#ffffff',
    pathActive: '#ff4fd8',
    planeBody: '#ffffff',
    planeShade: '#b9c5cb',
    planeWing: '#8e9ca4',
    planeTail: '#1f5fa8',
    planeLight: '#dfe6e9',
    planeDark: '#1d2f39',
    planeEngine: '#6d7d86',
    gear: '#38434a',
    wheel: '#161c1f',
    deep: '#0b0e10',
    cloud: '#dfe6e9',
    chip: '#103440',
    leader: '#59666d',
    note: '#d3dcdf',
    onBright: '#06210d',
  },
  light: {
    skyTop: '#bfe0f2',
    skyMiddle: '#e9f4fa',
    skyBottom: '#ffe3c4',
    sun: '#ffd58a',
    farHill: '#b7c2cb',
    nearHill: '#8aa2ad',
    ground: '#cfd8dc',
    runway: '#5b676e',
    runwayLine: '#ffffff',
    path: '#29333a',
    pathActive: '#a3128a',
    planeBody: '#ffffff',
    planeShade: '#b9c5cb',
    planeWing: '#8e9ca4',
    planeTail: '#1f5fa8',
    planeLight: '#dfe6e9',
    planeDark: '#1d2f39',
    planeEngine: '#6d7d86',
    gear: '#38434a',
    wheel: '#161c1f',
    deep: '#ffffff',
    cloud: '#c3ced6',
    chip: '#e0f1f5',
    leader: '#a9b6bc',
    note: '#29333a',
    onBright: '#ffffff',
  },
} as const;
