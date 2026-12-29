import { cloudText, parseMetar, visibilityText, windText } from './metar';

export interface TafGroup {
  readonly when: string;
  readonly said: string;
  readonly original: string;
}

const moment = (text: string) =>
  `dia ${text.slice(0, 2)}, ${text.slice(2, 4)}:${text.slice(4) || '00'}Z`;

/** One entry for each change group of the forecast. */
export function parseTaf(raw: string): TafGroup[] {
  const forecast = raw.replace(/=\s*$/, '').replace(/\s+/g, ' ').trim();
  return forecast.split(/\s(?=FM\d{6}|BECMG|PROB\d{2}|(?<!PROB\d{2} )TEMPO)/).map((group, i) => {
    const period = group.match(/\b(\d{4})\/(\d{4})\b/);
    const from = group.match(/^FM(\d{6})/);
    const probability = group.match(/^PROB(\d{2})/);
    const kind = !i
      ? 'Previsão'
      : from
        ? 'A partir de'
        : /TEMPO/.test(group)
          ? 'Temporário'
          : /^BECMG/.test(group)
            ? 'Mudando para'
            : '';
    const report = parseMetar(group.replace(/^(PROB\d{2}\s?)?(TEMPO|BECMG)?/, ''));
    const said = [
      report.wind && `vento ${windText(report.wind).toLowerCase()}`,
      report.visibility !== null && `visibilidade ${visibilityText(report)}`,
      ...report.weather,
      ...report.clouds.map((cloud) => cloudText(cloud).replace(/^./, (x) => x.toLowerCase())),
      report.cavok && 'sem nuvens baixas',
    ]
      .filter(Boolean)
      .join('; ');
    const time = from
      ? moment(from[1])
      : period
        ? `${moment(period[1])} a ${moment(period[2])}`
        : '';
    return {
      when: [probability && `Chance de ${probability[1]}%`, kind, time].filter(Boolean).join(' · '),
      said,
      original: group,
    };
  });
}
