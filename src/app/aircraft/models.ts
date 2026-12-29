/** Shapes of the 737-800 data. The data itself is generated from 737-800.html. */

/** A value of "Dados do voo" the person types or imports. */
export type FieldKey =
  | 'route'
  | 'cruiseWind'
  | 'topOfClimbOat'
  | 'origin'
  | 'destination'
  | 'departureRunway'
  | 'sid'
  | 'squawk'
  | 'originQnh'
  | 'initialAltitude'
  | 'cruiseAltitude'
  | 'alternate'
  | 'flightNumber'
  | 'costIndex'
  | 'transitionAltitude'
  | 'transitionLevel'
  | 'comFrequencies'
  | 'takeoffFlaps'
  | 'trim'
  | 'v1'
  | 'vr'
  | 'v2'
  | 'destinationElevation'
  | 'descentAltitude'
  | 'arrivalRunway'
  | 'destinationQnh'
  | 'windDirection'
  | 'windSpeed'
  | 'ilsFrequency'
  | 'ilsCourse'
  | 'minimums'
  | 'vref'
  | 'landingFlaps'
  | 'autobrake'
  | 'goAroundAltitude'
  | 'fuel'
  | 'reserves'
  | 'zfw'
  | 'taxiWeight'
  | 'takeoffWeight'
  | 'landingWeight';

export type ComputedFieldKey = 'zfwThousands' | 'reservesThousands' | 'wind';

/** A value shown on an item. A label replaces the default one. */
export interface ItemField {
  readonly key: FieldKey | ComputedFieldKey;
  readonly label?: string;
}

export type FlightEvent = 'offBlocks' | 'takeoff' | 'landing' | 'onBlocks';

export interface ChecklistItem {
  readonly name: string;
  readonly action: string;
  readonly tip: string;
  readonly note?: string;
  readonly fields?: readonly ItemField[];
  readonly event?: FlightEvent;
}

export interface Phase {
  readonly id: string;
  readonly title: string;
  readonly englishName: string;
  readonly items: readonly ChecklistItem[];
  /** Heading shown before the item of that index. `~` is a group, `#` is a trigger. */
  readonly headings: Readonly<Record<number, string>>;
  readonly canRestart?: boolean;
}

export interface FieldDefinition {
  /** Name in the form. */
  readonly label: string;
  /** Name on the item, as on the FMC. */
  readonly short: string;
  readonly example?: string;
  readonly options?: readonly string[];
}

export interface FieldGroup {
  readonly title: string;
  readonly keys: readonly FieldKey[];
}

export interface WeightLimit {
  readonly name: string;
  readonly englishName: string;
  readonly key: FieldKey;
  readonly kg: number;
  readonly thousandsOfPounds: number;
}

export interface AutolandLimit {
  readonly name: string;
  readonly value: string;
}

export interface FlapSpeed {
  readonly position: number;
  readonly use: string;
  readonly maxSpeed: number;
  readonly autoland: boolean;
}

export type SpeechRule = readonly [RegExp, string | ((match: string) => string)];

export interface ExtraQuestion {
  readonly pattern: RegExp;
  readonly question: string;
}
