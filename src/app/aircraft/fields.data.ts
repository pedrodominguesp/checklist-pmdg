// Generated from 737-800.html by tools/generate-aircraft-data.mjs. Do not edit.
import { FieldDefinition, FieldGroup, FieldKey } from './models';

export const FIELDS: Readonly<Record<FieldKey, FieldDefinition>> = {
  route: {
    label: 'Rota',
    short: 'Rota',
    example: 'SBSP/17R NIBRU UZ171 KEVUN SBRJ/20L',
  },
  cruiseWind: {
    label: 'Vento de cruzeiro (CRZ WIND)',
    short: 'CRZ WIND',
    example: '260°/054',
  },
  topOfClimbOat: {
    label: 'Temperatura no topo da subida (T/C OAT), °C',
    short: 'T/C OAT',
    example: '-48',
  },
  origin: {
    label: 'Origem',
    short: 'De',
    example: 'SBGR',
  },
  destination: {
    label: 'Destino',
    short: 'Para',
    example: 'SBRJ',
  },
  departureRunway: {
    label: 'Pista de decolagem',
    short: 'Pista',
    example: '27R',
  },
  sid: {
    label: 'Saída (SID)',
    short: 'SID',
    example: 'UKBEV1A',
  },
  squawk: {
    label: 'Squawk',
    short: 'Squawk',
    example: '4521',
  },
  originQnh: {
    label: 'QNH origem',
    short: 'QNH',
    example: '1018',
  },
  initialAltitude: {
    label: 'Altitude inicial',
    short: 'Alt',
    example: '6000',
  },
  cruiseAltitude: {
    label: 'Altitude de cruzeiro (TRIP/CRZ ALT)',
    short: 'Cruzeiro',
    example: 'FL360',
  },
  alternate: {
    label: 'Aeroporto de alternativa',
    short: 'Altn',
    example: 'SBGL',
  },
  flightNumber: {
    label: 'Número do voo (FLT NO)',
    short: 'Voo',
    example: 'GLO1234',
  },
  costIndex: {
    label: 'COST INDEX',
    short: 'CI',
    example: '30',
  },
  transitionAltitude: {
    label: 'Altitude de transição (TRANS ALT)',
    short: 'TRANS ALT',
    example: '7000',
  },
  transitionLevel: {
    label: 'Nível de transição (TRANS LVL)',
    short: 'TRANS LVL',
    example: 'FL080',
  },
  comFrequencies: {
    label: 'Frequências COM',
    short: 'COM',
    example: '118.10',
  },
  takeoffFlaps: {
    label: 'Flaps de decolagem',
    short: 'Flaps',
    options: ['1', '5', '10', '15', '25'],
  },
  trim: {
    label: 'Trim',
    short: 'Trim',
    example: '5.2',
  },
  v1: {
    label: 'V1',
    short: 'V1',
    example: '138',
  },
  vr: {
    label: 'VR',
    short: 'VR',
    example: '141',
  },
  v2: {
    label: 'V2',
    short: 'V2',
    example: '147',
  },
  destinationElevation: {
    label: 'Elevação do destino (ft)',
    short: 'Elev',
    example: '11',
  },
  descentAltitude: {
    label: 'Altitude de descida',
    short: 'Alt',
    example: '9000',
  },
  arrivalRunway: {
    label: 'Pista de pouso',
    short: 'Pista',
    example: '20L',
  },
  destinationQnh: {
    label: 'QNH destino',
    short: 'QNH',
    example: '1015',
  },
  windDirection: {
    label: 'Direção do vento (°)',
    short: '',
    example: '230',
  },
  windSpeed: {
    label: 'Velocidade do vento (kt)',
    short: '',
    example: '12',
  },
  ilsFrequency: {
    label: 'Frequência do ILS',
    short: 'ILS',
    example: '109.30',
  },
  ilsCourse: {
    label: 'Curso do ILS (°)',
    short: 'Curso',
    example: '196',
  },
  minimums: {
    label: 'Mínimos',
    short: 'Mín',
    example: 'DA 300',
  },
  vref: {
    label: 'VREF',
    short: 'VREF',
    example: '138',
  },
  landingFlaps: {
    label: 'Flaps de pouso',
    short: 'Flaps',
    options: ['15', '30', '40'],
  },
  autobrake: {
    label: 'Autobrake',
    short: 'Autobrake',
    options: ['OFF', '1', '2', '3', 'MAX'],
  },
  goAroundAltitude: {
    label: 'Altitude de arremetida',
    short: 'Alt',
    example: '5000',
  },
  fuel: {
    label: 'Combustível',
    short: 'Comb',
    example: '9500',
  },
  reserves: {
    label: 'Reservas, final e alternativa (RESERVES)',
    short: 'RESERVES',
    example: '2300',
  },
  zfw: {
    label: 'Sem combustível (ZFW)',
    short: 'ZFW',
    example: '58000',
  },
  taxiWeight: {
    label: 'Táxi',
    short: 'Táxi',
    example: '67700',
  },
  takeoffWeight: {
    label: 'Decolagem',
    short: 'TOW',
    example: '67500',
  },
  landingWeight: {
    label: 'Pouso',
    short: 'LW',
    example: '62000',
  },
};

export const FIELD_GROUPS: readonly FieldGroup[] = [
  {
    title: 'Rota',
    keys: ['route'],
  },
  {
    title: 'Saída',
    keys: [
      'flightNumber',
      'origin',
      'departureRunway',
      'sid',
      'squawk',
      'originQnh',
      'initialAltitude',
      'transitionAltitude',
      'cruiseAltitude',
      'cruiseWind',
      'topOfClimbOat',
      'costIndex',
      'comFrequencies',
    ],
  },
  {
    title: 'Decolagem',
    keys: ['takeoffFlaps', 'trim', 'v1', 'vr', 'v2'],
  },
  {
    title: 'Pesos',
    keys: ['zfw', 'fuel', 'reserves', 'taxiWeight', 'takeoffWeight', 'landingWeight'],
  },
  {
    title: 'Chegada',
    keys: [
      'destination',
      'alternate',
      'destinationElevation',
      'descentAltitude',
      'transitionLevel',
      'arrivalRunway',
      'destinationQnh',
      'windDirection',
      'windSpeed',
      'ilsFrequency',
      'ilsCourse',
      'minimums',
      'vref',
      'landingFlaps',
      'autobrake',
      'goAroundAltitude',
    ],
  },
];

/** Fields measured in the chosen weight unit. */
export const WEIGHT_FIELDS: readonly FieldKey[] = [
  'fuel',
  'reserves',
  'zfw',
  'taxiWeight',
  'takeoffWeight',
  'landingWeight',
];
