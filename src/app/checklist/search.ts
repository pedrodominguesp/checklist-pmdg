import { PHASES } from '../aircraft/phases.data';

export interface SearchHit {
  readonly phase: number;
  readonly item: number;
}

/** CK-14: ignores accents and case. */
export function plain(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const INDEX = PHASES.flatMap((phase, p) =>
  phase.items.map((item, i) => ({
    phase: p,
    item: i,
    text: plain([item.name, item.action, item.tip, item.note].join(' ')),
  })),
);

/** CK-14: name, action, tip and note, in every phase and in the go-around list. */
export function search(query: string): SearchHit[] {
  const wanted = plain(query.trim());
  if (!wanted) return [];
  return INDEX.filter((entry) => entry.text.includes(wanted)).map(({ phase, item }) => ({
    phase,
    item,
  }));
}
