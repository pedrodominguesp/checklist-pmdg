// Generated from 737-800.html by tools/generate-aircraft-data.mjs. Do not edit.
import { AutolandLimit, FlapSpeed, WeightLimit } from './models';

export const WEIGHT_LIMITS: readonly WeightLimit[] = [
  {
    name: 'Táxi',
    englishName: 'Maximum taxi weight',
    key: 'taxiWeight',
    kg: 79242,
    thousandsOfPounds: 174.7,
  },
  {
    name: 'Decolagem',
    englishName: 'Maximum takeoff weight',
    key: 'takeoffWeight',
    kg: 79015,
    thousandsOfPounds: 174.2,
  },
  {
    name: 'Pouso',
    englishName: 'Maximum landing weight',
    key: 'landingWeight',
    kg: 66360,
    thousandsOfPounds: 146.3,
  },
  {
    name: 'Sem combustível',
    englishName: 'Maximum zero fuel weight',
    key: 'zfw',
    kg: 62731,
    thousandsOfPounds: 138.3,
  },
];

export const AUTOLAND_LIMITS: readonly AutolandLimit[] = [
  {
    name: 'Rampa máxima (glideslope)',
    value: '3,25°',
  },
  {
    name: 'Rampa mínima (glideslope)',
    value: '2,5°',
  },
  {
    name: 'Vento de proa',
    value: '25 kt',
  },
  {
    name: 'Vento de cauda (até 15 kt em algumas versões)',
    value: '10 kt',
  },
  {
    name: 'Vento cruzado',
    value: '25 kt',
  },
];

export const FLAP_SPEEDS: readonly FlapSpeed[] = [
  {
    position: 1,
    use: 'Decolagem',
    maxSpeed: 250,
    autoland: false,
  },
  {
    position: 2,
    use: 'Transição',
    maxSpeed: 250,
    autoland: false,
  },
  {
    position: 5,
    use: 'Decolagem',
    maxSpeed: 250,
    autoland: false,
  },
  {
    position: 10,
    use: 'Decolagem',
    maxSpeed: 210,
    autoland: false,
  },
  {
    position: 15,
    use: 'Decolagem, aproximação e arremetida',
    maxSpeed: 200,
    autoland: false,
  },
  {
    position: 25,
    use: 'Decolagem e transição',
    maxSpeed: 190,
    autoland: false,
  },
  {
    position: 30,
    use: 'Pouso',
    maxSpeed: 175,
    autoland: true,
  },
  {
    position: 40,
    use: 'Pouso em pista curta',
    maxSpeed: 162,
    autoland: true,
  },
];
