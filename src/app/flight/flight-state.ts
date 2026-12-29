import { FieldKey } from '../aircraft/models';
import { APPROACH_PHASE } from '../aircraft/positions';

export type WeightUnit = 'kg' | 'lb';

/** Values of "Dados do voo". An absent key is an empty field (DV-01). */
export type FlightData = Readonly<Partial<Record<FieldKey, string>>>;

export interface RunwayCourse {
  readonly id: string;
  /** True course in degrees. */
  readonly course: number;
}

/** What the imported plan carries besides the fields: used by the weather window. */
export interface PlanExtras {
  readonly runways: Readonly<Record<string, readonly RunwayCourse[]>>;
  readonly eta: number | null;
}

/** Items marked in each phase: item index → time it was marked. */
export type Done = Readonly<Record<string, Readonly<Record<number, number>>>>;

/** Everything saved in the browser (ES-02). */
export interface FlightState {
  readonly phase: number;
  readonly item: number;
  /** Phase the go-around returns to. */
  readonly returnPhase: number;
  readonly done: Done;
  readonly voice: boolean;
  readonly tips: boolean;
  readonly unit: WeightUnit;
  readonly alias: string;
  readonly plan: PlanExtras | null;
  readonly data: FlightData;
  /** Question typed in the help window. */
  readonly doubt: string;
  /** Phase and item of the last help window. */
  readonly helpFor: readonly [number, number] | null;
}

export const INITIAL_STATE: FlightState = {
  phase: 0,
  item: 0,
  returnPhase: APPROACH_PHASE,
  done: {},
  voice: false,
  tips: true,
  unit: 'kg',
  alias: '',
  plan: null,
  data: {},
  doubt: '',
  helpFor: null,
};
