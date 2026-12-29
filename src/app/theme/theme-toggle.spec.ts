import { TestBed } from '@angular/core/testing';

import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  beforeEach(() => localStorage.clear());

  it('switches the theme when clicked and names the other one', async () => {
    const fixture = TestBed.createComponent(ThemeToggle);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.textContent?.trim()).toBe('Tema claro');

    button.click();
    await fixture.whenStable();

    expect(button.textContent?.trim()).toBe('Tema escuro');
    expect(document.documentElement.classList).toContain('cockpit-light-AA');
  });
});
