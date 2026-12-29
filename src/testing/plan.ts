// The invented plan used by the screen tests of the HTML.
import planText from '../../testes/dados/simbrief-ficticio.json' with { loader: 'text' };

/* eslint-disable @typescript-eslint/no-explicit-any */
export function fictitiousPlan(): any {
  // The type checker sees the JSON; the loader hands it over as text.
  return JSON.parse(planText as unknown as string);
}
