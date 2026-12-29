// Geometry of the flight profile, as drawn by 737-800.html.
import { PHASES } from '../aircraft/phases.data';
import { APPROACH_PHASE, GO_AROUND_PHASE, LAST_PHASE } from '../aircraft/positions';
import { PHASE_ALTITUDES } from '../aircraft/profile.data';
import { doneCount, isComplete } from '../checklist/progress';
import { FlightState } from '../flight/flight-state';

type Point = [number, number];

/** IF-03: the drawing of the flight, or null while the area has no width. */
export function profileDrawing(state: FlightState, width: number, height: number) {
  if (!width) return null;
  const phase = state.phase;
  const narrow = width < 600;
  const ground = height - 30;
  const scale = narrow ? 0.5 : 0.95;
  const top = narrow ? 42 : 66;
  const count = PHASE_ALTITUDES.length;
  const points: Point[] = PHASE_ALTITUDES.map((altitude, i) => [
    ((i + 0.5) * width) / count,
    ground - altitude * (ground - top),
  ]);
  const slopes = points.map((point, i) => {
    const before = i ? point[1] - points[i - 1][1] : 0;
    const after = i < LAST_PHASE ? points[i + 1][1] - point[1] : 0;
    return before * after > 0 ? (before + after) / 2 : 0;
  });
  const dx = width / count / 3;
  const segment = (i: number) =>
    `C${points[i - 1][0] + dx} ${points[i - 1][1] + slopes[i - 1] / 3} ${points[i][0] - dx} ${points[i][1] - slopes[i] / 3} ${points[i]}`;
  const hill = (size: number, values: number[]) =>
    `M0 ${height}L0 ${ground - size * values[0]}` +
    values
      .slice(1)
      .map((value, i) => {
        const step = width / (values.length - 1);
        const x = (i + 1) * step;
        return `C${x - step * 0.6} ${ground - size * values[i]} ${x - step * 0.4} ${ground - size * value} ${x} ${ground - size * value}`;
      })
      .join('') +
    `L${width} ${height}Z`;
  const goingAround = phase === GO_AROUND_PHASE;
  const at: Point = goingAround ? [points[12][0], ground - (ground - top) * 0.4] : points[phase];
  const x = Math.max(64 * scale + 4, Math.min(width - 64 * scale - 4, at[0]));
  const angle = goingAround
    ? -14
    : phase === 6
      ? -13
      : Math.max(-16, Math.min(10, (Math.atan2(slopes[phase], width / count) * 180) / Math.PI));
  const gear = !goingAround && (phase < 6 || phase >= APPROACH_PHASE);
  const airborne = goingAround || PHASE_ALTITUDES[phase] > 0;
  return {
    width,
    height,
    ground,
    sun: { x: width * 0.84, y: ground - height * 0.2, r: height * 0.12 },
    farHill: hill(height * 0.42, [0.5, 0.9, 0.35, 0.7, 0.3, 0.55, 0.25, 0.8, 0.4]),
    nearHill: hill(height * 0.26, [0.8, 0.3, 0.7, 0.2, 0.4, 0.15, 0.6, 0.3, 0.9, 0.5]),
    line: `M${points[0]}${points
      .slice(1)
      .map((_, i) => segment(i + 1))
      .join('')}`,
    active: goingAround
      ? `M${points[APPROACH_PHASE]}Q${points[11][0]} ${ground - 6} ${at}`
      : phase
        ? `M${points[phase - 1]}${segment(phase)}`
        : '',
    dots: points.map(([cx, cy], i) => ({
      cx,
      cy,
      r: i === phase ? 7 : narrow ? 4 : 5.5,
      state: isComplete(state, i) ? 'done' : i === phase ? 'active' : 'pending',
    })),
    plane: `translate(${x} ${at[1] - (gear ? 22 : 18) * scale - (airborne ? 10 : 0)}) rotate(${angle}) scale(${scale})`,
    gear,
  };
}

/** IF-04: one button per phase over the drawing. */
export function profileStops(state: FlightState) {
  return PHASES.slice(0, GO_AROUND_PHASE).map((phase, index) => ({
    index,
    title: phase.title,
    label: `${phase.title}, ${doneCount(state, index)} de ${phase.items.length}`,
  }));
}
