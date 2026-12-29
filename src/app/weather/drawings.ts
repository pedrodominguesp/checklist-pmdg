// Geometry of the compass and of the clouds.
import { formatNumber } from '../flight-data/weights';

import { Cloud, cloudText, Metar, Wind, windText } from './metar';

const at = (degrees: number, radius: number): [string, string] => {
  const angle = (degrees * Math.PI) / 180;
  return [(110 + radius * Math.sin(angle)).toFixed(1), (110 - radius * Math.cos(angle)).toFixed(1)];
};

export function compass(wind: Wind | null, course: number, runway: string) {
  const degrees = Array.from({ length: 36 }, (_, i) => i * 10);
  return {
    ticks: degrees.map((d) => ({
      d: `M${at(d, 102).join(' ')}L${at(d, d % 30 ? 96 : 90).join(' ')}`,
      major: !(d % 30),
    })),
    labels: degrees
      .filter((d) => !(d % 30))
      .map((d) => {
        const [x, y] = at(d, 77);
        const cardinal: Record<number, string> = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
        return { x, y: +y + 5, text: cardinal[d] ?? String(d / 10) };
      }),
    runway: course ? { rotate: `rotate(${course} 110 110)`, id: runway } : null,
    arrow: wind?.speed && wind.direction !== null ? `rotate(${wind.direction} 110 110)` : '',
    label: `Vento ${windText(wind)}${course ? `, pista ${runway}` : ''}`,
  };
}

const PUFFS: Readonly<Record<Cloud['cover'], number>> = { FEW: 2, SCT: 4, BKN: 6, OVC: 8, VV: 8 };

export function cloudLayers(report: Metar) {
  const layers = report.clouds.filter((c): c is Cloud & { feet: number } => c.feet !== null);
  const highest = Math.max(0, ...layers.map((c) => c.feet));
  const top = Math.max(5000, Math.ceil((highest * 1.15) / 5000) * 5000);
  const y = (feet: number) => 200 - (feet / top) * 180;
  return {
    scale: Array.from({ length: 6 }, (_, i) => {
      const feet = (top / 5) * i;
      return { y: y(feet), text: formatNumber(feet) };
    }),
    layers: layers.map((cloud) => {
      const height = Math.max(20, y(cloud.feet));
      const step = cloud.cover === 'OVC' || cloud.cover === 'VV' ? 24 : 26;
      return {
        y: height,
        puffs: Array.from(
          { length: PUFFS[cloud.cover] },
          (_, i) =>
            `M${68 + i * step - 12} ${height}a7 7 0 0 1 3-13a9 9 0 0 1 17 0a7 7 0 0 1 3 13Z`,
        ),
        text: `${cloud.cover} ${formatNumber(cloud.feet)}${cloud.type ? ` ${cloud.type}` : ''}`,
      };
    }),
    empty: layers.length
      ? ''
      : report.cavok || report.clear
        ? 'Sem nuvens relevantes'
        : 'Sem dado de nuvens',
    label: `Nuvens: ${layers.map(cloudText).join(', ') || 'nenhuma relevante'}`,
  };
}
