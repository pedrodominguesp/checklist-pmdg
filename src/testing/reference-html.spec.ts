import { loadReference } from './reference-html';

describe('reference HTML', () => {
  it('counts 245 items (CK-01)', () => {
    const reference = loadReference();

    expect(reference.get('TOTAL')).toBe(245);
    expect(reference.text('#total')).toBe('0 de 245 itens feitos');
  });
});
