// Task 3.4: IF-03, compared with the drawing of the HTML.
import { PHASES } from '../aircraft/phases.data';
import { renderApp } from '../../testing/app-page';
import { loadReference } from '../../testing/reference-html';
import { INITIAL_STATE } from '../flight/flight-state';

import { profileDrawing } from './profile-drawing';

const HEIGHT = 200;

function htmlDrawing(phase: number, width: number) {
  const html = loadReference();
  for (const [name, value] of [
    ['clientWidth', width],
    ['clientHeight', HEIGHT],
  ] as const) {
    Object.defineProperty(html.document.querySelector('#sky'), name, { get: () => value });
  }
  html.get(`goTo(${phase})`);
  return html.document.querySelector('#art')!;
}

describe('flight profile', () => {
  it.each([320, 1000])('draws every phase as the HTML at %i px wide (IF-03)', (width) => {
    for (let phase = 0; phase < PHASES.length; phase++) {
      const art = htmlDrawing(phase, width);
      const attribute = (selector: string, name: string) =>
        [...art.querySelectorAll(selector)].map((e) => e.getAttribute(name));
      const drawing = profileDrawing({ ...INITIAL_STATE, phase }, width, HEIGHT)!;
      const paths = attribute('path', 'd');

      expect(paths).toContain(drawing.farHill);
      expect(paths).toContain(drawing.nearHill);
      expect(paths).toContain(drawing.line);
      if (drawing.active) expect(paths).toContain(drawing.active);
      expect(attribute('g', 'transform')).toEqual([drawing.plane]);
      expect(attribute('circle[stroke]', 'cx')).toEqual(drawing.dots.map((d) => String(d.cx)));
      expect(attribute('circle[stroke]', 'cy')).toEqual(drawing.dots.map((d) => String(d.cy)));
      expect(attribute('circle[stroke]', 'r')).toEqual(drawing.dots.map((d) => String(d.r)));
      // The landing gear: on the ground and from the approach on.
      expect(art.querySelector('path[d^="M41 8V18"]') !== null).toBe(drawing.gear);
    }
  });

  it('offers one button for each phase, which opens it (IF-03)', async () => {
    const page = await renderApp();
    const stops = page.all<HTMLButtonElement>('app-profile button');

    expect(stops).toHaveLength(15);
    expect(stops[0].getAttribute('aria-label')).toBe('Preparação da cabine, 0 de 59');
    await page.click(stops[4]);
    expect(page.text('[data-phase-head] h2')).toBe(stops[4].title);
  });
});
